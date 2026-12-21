export const site = { url: 'https://ananmay.net', author: 'Ananmay Sharan' };

export function siteUrl(path: string): string {
    return new URL(path, site.url).href;
}

// Use the route name by default. Articles and custom project names supply a title.
export function pageTitle(route: string | null, title?: string): string {
    const slug = route?.split('/').pop();
    const name = title ?? slug?.replaceAll('-', ' ').replace(/\b\w/g, letter => letter.toUpperCase());
    return name ? `${name} · ${site.author}` : site.author;
}
