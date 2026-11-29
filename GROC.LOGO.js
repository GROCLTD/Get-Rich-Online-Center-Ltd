window.BRAND = {
    logoUrl: "https://oagcymvgmxuwcvejtgdw.supabase.co/storage/v1/object/public/brand-assets/Get%20Rich%20Online%20Center%20Ltd%20Logo.png"
};

document.querySelectorAll(".company-logo").forEach(img => {
    img.src = window.BRAND.logoUrl;
});
