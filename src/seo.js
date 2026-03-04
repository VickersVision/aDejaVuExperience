export function injectSEO({ title, description, schema }) {
    // Update Title
    document.title = title ? `${title} | A Deja Vu Experience` : 'A Deja Vu Experience | Waxahachie, TX';

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', description || 'A Deja Vu Experience in Waxahachie, TX. Book with Adayshia — master stylist specializing in sew-ins, knotless braids, quick weaves, sleek styles, wigs, and more.');
    }

    // Inject Schema
    let existingSchema = document.querySelector('#seo-schema');
    if (existingSchema) {
        existingSchema.remove();
    }

    if (schema) {
        const script = document.createElement('script');
        script.id = 'seo-schema';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
    }
}
