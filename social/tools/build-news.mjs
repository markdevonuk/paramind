// ============================================================
// PARAMEDIC NEWS — PAGE BUILDER
//
// Writes the news stories straight into the web pages, so search
// engines (and people on slow connections) get the stories as part
// of the page itself rather than waiting for a script to fetch them.
//
// Run it from anywhere:   node social/tools/build-news.mjs
//
// It reads:
//   social/latest.json    the newest round-up
//   social/stories.json   every story from every round-up
//   Paramind's own news articles, from the website's database
//   (the "paramindNews" list Mark fills in from the admin page).
//   If the database cannot be reached, the Paramind articles already
//   in the pages are left exactly as they are.
//
// It writes:
//   news.html             this month's round-ups (only the parts
//                         between the NEWS-BUILD markers change)
//   news-YYYY-MM.html     one page for each earlier month, made
//                         from news.html
//   sitemap.xml           the news entries only
//
// It needs nothing installed and is safe to run again and again:
// with the same data it writes exactly the same files.
//
// It runs by itself: the GitHub Action in
// .github/workflows/build-news.yml runs it whenever the news data
// changes, and once a day to pick up new Paramind articles.
// ============================================================
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = 'https://paramind.co.uk/';
const SOCIAL_IMAGE = SITE + 'images/paramind-social-preview.png?v=1';
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
                     'August', 'September', 'October', 'November', 'December'];

// ---------- small helpers (these match the ones inside news.html) ----------

function escapeHtml(text) {
    return String(text == null ? '' : text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function safeLink(link) {
    if (typeof link !== 'string') return '';
    const trimmed = link.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

// "2026-11-27" -> "2026-11"
function monthOf(folder) {
    return /^\d{4}-\d{2}-\d{2}$/.test(folder || '') ? folder.slice(0, 7) : '';
}

// "2026-11" -> "November 2026"
function monthName(month) {
    const name = MONTH_NAMES[parseInt(month.slice(5, 7), 10) - 1];
    return name ? name + ' ' + month.slice(0, 4) : month;
}

// "Thursday 26 – Friday 27 November 2026" -> "26–27 November 2026"
function tidyDate(text) {
    return String(text == null ? '' : text)
        .replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b,?\s*/gi, '')
        .replace(/^(\d{1,2})\s*[–-]\s*(\d{1,2}\s)/, '$1–$2')
        .replace(/\s+/g, ' ')
        .trim();
}

function monthFile(month) { return 'news-' + month + '.html'; }

// A Paramind page such as upgrade.html (used by Paramind's own articles)
function safePageLink(link) {
    if (typeof link !== 'string') return '';
    const trimmed = link.trim();
    return /^[a-z0-9-]+\.html([?#].*)?$/i.test(trimmed) ? trimmed : '';
}

// A date as its UK month, e.g. "2026-11"
function ukMonth(when) {
    return when.toLocaleDateString('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).slice(0, 7);
}

// Everything between the two markers of a block, or null if the page has no such block
function readBlock(html, name) {
    const open = '<!-- NEWS-BUILD:' + name + ' -->';
    const close = '<!-- /NEWS-BUILD:' + name + ' -->';
    const start = html.indexOf(open);
    const end = html.indexOf(close);
    if (start === -1 || end === -1 || end < start) return null;
    return html.slice(start + open.length, html.lastIndexOf('\n', end)).replace(/^\n/, '');
}

// Text that is safe inside a <script type="application/ld+json"> block
function jsonForHtml(value) {
    return JSON.stringify(value, null, 2).replace(/</g, '\\u003c').replace(/^/gm, '    ');
}

// Swap everything between <!-- NEWS-BUILD:NAME --> and <!-- /NEWS-BUILD:NAME -->
function fillBlock(html, name, inner) {
    const open = '<!-- NEWS-BUILD:' + name + ' -->';
    const close = '<!-- /NEWS-BUILD:' + name + ' -->';
    const start = html.indexOf(open);
    const end = html.indexOf(close);
    if (start === -1 || end === -1 || end < start || html.indexOf(open, start + 1) !== -1) {
        throw new Error('news.html is missing the NEWS-BUILD:' + name + ' markers (or has them twice)');
    }
    const indent = html.slice(html.lastIndexOf('\n', end) + 1, end);
    return html.slice(0, start + open.length) + '\n' + inner.replace(/\s+$/, '') + '\n' + indent + html.slice(end);
}

// ---------- the story card (same markup as storyCard() in news.html) ----------

function storyCard(story, id) {
    const link = safeLink(story.link);
    let html = '<article class="news-card" id="' + escapeHtml(id) + '">';
    if (story.region) {
        html += '<div class="news-card-region">' + escapeHtml(story.region) + '</div>';
    }
    html += '<h2 class="news-card-headline">' + escapeHtml(story.headline) + '</h2>';
    if (story.body) {
        html += '<p class="news-card-body">' + escapeHtml(story.body) + '</p>';
    }
    // "whyLong" is the fuller web version; "why" is the short one used on the TikTok slides
    const why = story.whyLong || story.why;
    if (why) {
        html += '<div class="news-card-why">' +
                    '<div class="news-card-why-label">Why it matters</div>' +
                    '<p class="news-card-why-text">' + escapeHtml(why) + '</p>' +
                '</div>';
    }
    html += '<div class="news-card-footer">';
    html += '<span class="news-card-source">' + (story.source ? 'Source: ' + escapeHtml(story.source) : '') + '</span>';
    if (link) {
        html += '<a class="news-card-link" href="' + escapeHtml(link) + '" target="_blank" rel="noopener noreferrer">' +
                    'Read the full story <i class="bi bi-box-arrow-up-right"></i>' +
                '</a>';
    }
    html += '</div>';
    html += '</article>';
    return html;
}

// Paramind's own article (same markup as paramindCard() in news.html)
function paramindCard(item, number) {
    const external = safeLink(item.link);
    const page = safePageLink(item.link);
    let html = '<article class="news-card news-card--paramind" id="paramind-' + number + '">';
    html += '<div class="news-card-region">Paramind news</div>';
    html += '<h2 class="news-card-headline">' + escapeHtml(item.headline) + '</h2>';
    if (item.body) {
        html += '<p class="news-card-body">' + escapeHtml(item.body) + '</p>';
    }
    if (external) {
        html += '<div class="news-card-footer"><span></span>' +
                '<a class="news-card-link" href="' + escapeHtml(external) + '" target="_blank" rel="noopener noreferrer">' +
                'Find out more <i class="bi bi-box-arrow-up-right"></i></a></div>';
    } else if (page) {
        html += '<div class="news-card-footer"><span></span>' +
                '<a class="news-card-link" href="' + escapeHtml(page) + '">' +
                'Find out more <i class="bi bi-arrow-right"></i></a></div>';
    }
    html += '</article>';
    return html;
}

// The box of Paramind articles at the top of a page
function paramindBlock(articles) {
    let html = '        <div id="paramindNews" class="news-list">';
    if (articles.length > 0) {
        html += '\n';
        articles.forEach((item, index) => { html += '            ' + paramindCard(item, index + 1) + '\n'; });
        html += '        ';
    }
    return html + '</div>';
}

// One round-up: a date line, then its story cards.
// "first" is the top round-up on the page (no extra gap above it).
// On news.html the newest round-up's cards are numbered story-1, story-2...
// because the home page headline strip links to those.
function roundupHtml(roundup, first, numberedIds) {
    const pad = '            ';
    let html = pad + '<section class="news-roundup">\n';
    html += pad + '    <p class="news-date' + (first ? '' : ' news-date--more') + '"><i class="bi bi-calendar3"></i>' +
            '<time datetime="' + escapeHtml(roundup.folder) + '">' + escapeHtml(tidyDate(roundup.date)) + '</time></p>\n';
    html += pad + '    <div class="news-list">\n';
    roundup.stories.forEach((story, index) => {
        html += pad + '        ' + storyCard(story, storyId(roundup, index, numberedIds)) + '\n';
    });
    html += pad + '    </div>\n';
    html += pad + '</section>\n';
    return html;
}

function storyId(roundup, index, numberedIds) {
    return numberedIds ? 'story-' + (index + 1) : 's-' + roundup.folder + '-' + (index + 1);
}

function monthRow(href, label) {
    return '            <a class="news-earlier news-earlier--link" href="' + escapeHtml(href) + '">' +
           '<span>' + escapeHtml(label) + '</span><i class="bi bi-chevron-right"></i></a>\n';
}

const FOOTNOTE = '            <p class="news-footnote">Summaries are written by Paramind from the sources shown. ' +
                 'Follow the link on each story to read the original.</p>\n';

// ---------- read the data ----------

function readJson(path) {
    return JSON.parse(readFileSync(join(ROOT, path), 'utf8'));
}

const latest = readJson('social/latest.json');
const allStories = (readJson('social/stories.json').stories || []).filter(s => s && s.headline && monthOf(s.folder));

const latestStories = (latest.stories || []).filter(s => s && s.headline);
const thisMonth = monthOf(latest.folder);
if (!thisMonth || latestStories.length === 0) {
    throw new Error('social/latest.json has no folder date or no stories. Nothing was changed.');
}

// Group every story into round-ups (one per dated folder), newest first
const roundups = [];
allStories.forEach(story => {
    let roundup = roundups.find(r => r.folder === story.folder);
    if (!roundup) {
        roundup = { folder: story.folder, date: story.date, stories: [] };
        roundups.push(roundup);
    }
    roundup.stories.push(story);
});
roundups.sort((a, b) => (a.folder < b.folder ? 1 : a.folder > b.folder ? -1 : 0));

// The newest round-up always comes from latest.json (that is what the home page strip reads)
const newest = { folder: latest.folder, date: latest.date, stories: latestStories };
const restOfThisMonth = roundups.filter(r => monthOf(r.folder) === thisMonth && r.folder !== latest.folder);
const earlierMonths = [...new Set(roundups.map(r => monthOf(r.folder)).filter(m => m < thisMonth))].sort().reverse();

// ---------- Paramind's own news articles (from the website's database) ----------
// Returns the articles newest first, or null if the database could not be read.
// The list is public (the news page itself reads it without a login).

const PARAMIND_NEWS_URL = 'https://firestore.googleapis.com/v1/projects/paramind-64b8e/databases/(default)/documents/paramindNews';

async function loadParamindArticles() {
    try {
        const docs = [];
        let pageToken = '';
        for (let page = 0; page < 20; page++) {
            let data;
            if (process.env.PARAMIND_NEWS_TEST_FILE) {
                // For testing only: read a saved copy of the database's answer instead
                data = JSON.parse(readFileSync(process.env.PARAMIND_NEWS_TEST_FILE, 'utf8'));
            } else {
                const response = await fetch(PARAMIND_NEWS_URL + '?pageSize=300' + (pageToken ? '&pageToken=' + encodeURIComponent(pageToken) : ''),
                                             { signal: AbortSignal.timeout(20000) });
                if (!response.ok) throw new Error('HTTP ' + response.status);
                data = await response.json();
            }
            (data.documents || []).forEach(doc => docs.push(doc));
            pageToken = data.nextPageToken || '';
            if (!pageToken) break;
        }
        const text = (fields, key) => (fields[key] && typeof fields[key].stringValue === 'string') ? fields[key].stringValue : '';
        const articles = docs.map(doc => {
            const fields = doc.fields || {};
            const stamp = fields.publishedAt && fields.publishedAt.timestampValue;
            const when = stamp ? new Date(stamp) : null;
            return {
                headline: text(fields, 'headline'),
                body: text(fields, 'body'),
                link: text(fields, 'link'),
                when: (when && !isNaN(when.getTime())) ? when : null
            };
        }).filter(item => item.headline);
        // Newest first, the same order the page's own script uses
        articles.sort((a, b) => (b.when ? b.when.getTime() : 0) - (a.when ? a.when.getTime() : 0));
        return articles;
    } catch (error) {
        console.warn('Could not read the Paramind news articles (' + error.message + '). The ones already in the pages were left as they are.');
        return null;
    }
}

const paramindArticles = await loadParamindArticles();

// The Paramind block for one page. Same rule as the page's own script:
// news.html shows this month's articles (and anything newer); a month page shows only that month's.
function paramindFor(page, existingFile) {
    if (paramindArticles === null) {
        // Database not reachable: keep whatever that page already has
        const existing = existsSync(join(ROOT, existingFile)) ? readBlock(readFileSync(join(ROOT, existingFile), 'utf8'), 'PARAMIND') : null;
        return existing !== null ? existing : paramindBlock([]);
    }
    const month = monthOf(page.builtFolder);
    const chosen = paramindArticles.filter(item => {
        if (page.kind === 'month') return item.when && ukMonth(item.when) === month;
        return !(item.when && ukMonth(item.when) < month);
    });
    return paramindBlock(chosen);
}

// ---------- the parts of a page ----------

function headBlock(page) {
    const graph = [
        {
            '@type': 'CollectionPage',
            '@id': page.url + '#page',
            url: page.url,
            name: page.heading,
            description: page.description,
            inLanguage: 'en-GB',
            dateModified: page.modified,
            isPartOf: { '@id': SITE + '#website' },
            publisher: { '@id': SITE + '#organization' },
            mainEntity: { '@id': page.url + '#stories' }
        },
        {
            '@type': 'ItemList',
            '@id': page.url + '#stories',
            name: page.heading,
            numberOfItems: page.items.length,
            itemListElement: page.items.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.name,
                url: page.url + '#' + item.id
            }))
        },
        {
            '@type': 'Organization',
            '@id': SITE + '#organization',
            name: 'Paramind',
            url: SITE,
            logo: SITE + 'images/icons/icon-512x512.png'
        },
        { '@type': 'WebSite', '@id': SITE + '#website', name: 'Paramind', url: SITE }
    ];
    if (page.breadcrumb) {
        graph.push({
            '@type': 'BreadcrumbList',
            itemListElement: page.breadcrumb.map((crumb, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: crumb.name,
                item: crumb.url
            }))
        });
    }
    return [
        '    <!-- Written by social/tools/build-news.mjs. Do not edit by hand. -->',
        '    <title>' + escapeHtml(page.title) + '</title>',
        '    <meta name="description" content="' + escapeHtml(page.description) + '">',
        '    <link rel="canonical" href="' + escapeHtml(page.url) + '">',
        '    <meta name="robots" content="index, follow">',
        '    <meta property="og:type" content="website">',
        '    <meta property="og:site_name" content="Paramind">',
        '    <meta property="og:url" content="' + escapeHtml(page.url) + '">',
        '    <meta property="og:title" content="' + escapeHtml(page.title) + '">',
        '    <meta property="og:description" content="' + escapeHtml(page.description) + '">',
        '    <meta property="og:image" content="' + escapeHtml(SOCIAL_IMAGE) + '">',
        '    <meta name="twitter:card" content="summary_large_image">',
        '    <meta name="twitter:title" content="' + escapeHtml(page.title) + '">',
        '    <meta name="twitter:description" content="' + escapeHtml(page.description) + '">',
        '    <meta name="twitter:image" content="' + escapeHtml(SOCIAL_IMAGE) + '">',
        '    <!-- Structured data: tells search engines what is on this page. Not visible on the page. -->',
        '    <script type="application/ld+json">',
        jsonForHtml({ '@context': 'https://schema.org', '@graph': graph }),
        '    </script>'
    ].join('\n');
}

function headerBlock(page) {
    return [
        '        <div class="section-header">',
        '            <div class="section-header-label">News</div>',
        '            <h1 class="section-header-title">' + escapeHtml(page.heading) + '</h1>',
        '            <div class="section-header-tagline">' + escapeHtml(page.tagline) + '</div>',
        '        </div>'
    ].join('\n');
}

function contentBlock(page) {
    return '        <div id="newsContent" data-page="' + page.kind + '" data-built-folder="' + escapeHtml(page.builtFolder) + '">\n' +
           page.body +
           '        </div>';
}

function buildPage(template, page, file) {
    let html = fillBlock(template, 'PARAMIND', paramindFor(page, file));
    html = fillBlock(html, 'HEAD', headBlock(page));
    html = fillBlock(html, 'HEADER', headerBlock(page));
    html = fillBlock(html, 'CONTENT', contentBlock(page));
    return html;
}

// ---------- news.html: this month ----------

function latestPage() {
    let body = roundupHtml(newest, true, true);
    restOfThisMonth.forEach(r => { body += roundupHtml(r, false, false); });
    body += FOOTNOTE;
    if (earlierMonths.length > 0) {
        body += '            <h2 class="news-earlier-title">Earlier news</h2>\n';
        earlierMonths.forEach(month => { body += monthRow(monthFile(month), monthName(month)); });
    }

    const items = newest.stories.map((s, i) => ({ name: s.headline, id: storyId(newest, i, true) }));
    restOfThisMonth.forEach(r => r.stories.forEach((s, i) => items.push({ name: s.headline, id: storyId(r, i, false) })));

    return {
        kind: 'latest',
        builtFolder: latest.folder,
        url: SITE + 'news.html',
        title: 'UK Paramedic News: Ambulance Service News Round-up | Paramind',
        heading: 'Paramedic news',
        tagline: 'UK ambulance and paramedic news, updated Monday, Wednesday and Friday',
        description: 'The latest UK paramedic and ambulance service news, summarised for working paramedics and students, ' +
                     'with why each story matters. Updated Monday, Wednesday and Friday.',
        modified: latest.published || latest.folder,
        items,
        body
    };
}

// ---------- news-YYYY-MM.html: one earlier month ----------

function monthPage(month) {
    const monthRoundups = roundups.filter(r => monthOf(r.folder) === month);
    const name = monthName(month);
    const count = monthRoundups.reduce((total, r) => total + r.stories.length, 0);

    let body = '';
    monthRoundups.forEach((r, index) => { body += roundupHtml(r, index === 0, false); });
    body += FOOTNOTE;
    body += '            <h2 class="news-earlier-title">More paramedic news</h2>\n';
    body += monthRow('news.html', 'Latest news');
    earlierMonths.filter(m => m !== month).forEach(m => { body += monthRow(monthFile(m), monthName(m)); });

    const items = [];
    monthRoundups.forEach(r => r.stories.forEach((s, i) => items.push({ name: s.headline, id: storyId(r, i, false) })));

    // A description that is different for every month: it names the first few stories
    const firstHeadlines = items.slice(0, 3).map(item => item.name).join('; ');
    const url = SITE + monthFile(month);

    return {
        kind: 'month',
        builtFolder: monthRoundups[0].folder,
        url,
        title: 'UK Paramedic News: ' + name + ' | Paramind',
        heading: 'Paramedic news: ' + name,
        tagline: 'UK ambulance and paramedic news from ' + name,
        description: 'UK paramedic and ambulance service news from ' + name + ', summarised by Paramind. ' +
                     count + ' stories, including: ' + firstHeadlines + '.',
        modified: monthRoundups[0].folder,
        breadcrumb: [
            { name: 'Paramedic news', url: SITE + 'news.html' },
            { name, url }
        ],
        items,
        body
    };
}

// ---------- write the pages ----------

const template = readFileSync(join(ROOT, 'news.html'), 'utf8');
const written = [];

writeFileSync(join(ROOT, 'news.html'), buildPage(template, latestPage(), 'news.html'));
written.push('news.html (' + (restOfThisMonth.length + 1) + ' round-ups for ' + monthName(thisMonth) + ')');

earlierMonths.forEach(month => {
    let html = buildPage(template, monthPage(month), monthFile(month));
    html = html.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Made from news.html by social/tools/build-news.mjs. Do not edit this file by hand: change news.html and run the script again. -->');
    writeFileSync(join(ROOT, monthFile(month)), html);
    written.push(monthFile(month));
});

// ---------- sitemap.xml: refresh the news entries only ----------

function sitemapEntry(file, lastmod, changefreq, priority) {
    return '    <url>\n' +
           '        <loc>' + SITE + file + '</loc>\n' +
           '        <lastmod>' + lastmod + '</lastmod>\n' +
           '        <changefreq>' + changefreq + '</changefreq>\n' +
           '        <priority>' + priority + '</priority>\n' +
           '    </url>\n';
}

const sitemapPath = join(ROOT, 'sitemap.xml');
let sitemap = readFileSync(sitemapPath, 'utf8');
const newsEntry = /    <url>\s*<loc>https:\/\/paramind\.co\.uk\/news(-\d{4}-\d{2})?\.html<\/loc>[\s\S]*?<\/url>\n/g;
const firstAt = sitemap.search(newsEntry);
if (firstAt === -1) {
    console.warn('sitemap.xml has no news.html entry, so it was left alone.');
} else {
    let entries = sitemapEntry('news.html', latest.folder, 'daily', '0.8');
    earlierMonths.forEach(month => {
        const lastFolder = roundups.find(r => monthOf(r.folder) === month).folder;
        entries += sitemapEntry(monthFile(month), lastFolder, 'monthly', '0.6');
    });
    const before = sitemap.slice(0, firstAt);
    const after = sitemap.slice(firstAt).replace(newsEntry, '');
    sitemap = before + entries + after;
    writeFileSync(sitemapPath, sitemap);
    written.push('sitemap.xml');
}

if (paramindArticles !== null) written.push(paramindArticles.length + ' Paramind article(s) read from the database');
console.log('Paramedic news pages built:');
written.forEach(line => console.log('  ' + line));
