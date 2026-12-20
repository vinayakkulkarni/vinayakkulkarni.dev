<script setup lang="ts">
  import { PRODUCT_GROUPS, projectsIn } from '~/data/projects';

  useProjectListSchema(
    'Products and sites by Vinayak Kulkarni',
    projectsIn(PRODUCT_GROUPS),
  );

  useSeoMeta({
    title: 'Projects by Vinayak Kulkarni - Maps & Geospatial Tools',
    description:
      'Maps, tile servers, Vue components, and open source tools for the geospatial ecosystem.',
    ogTitle: 'Projects by Vinayak Kulkarni - Maps & Geospatial Tools',
    ogDescription:
      'Maps, tile servers, Vue components, and open source tools for the geospatial ecosystem.',
    ogUrl: 'https://vinayakkulkarni.dev/projects',
    ogImage:
      'https://vinayakkulkarni.dev/og/projects.png?title=Projects&description=Maps%2C%20tile%20servers%2C%20Vue%20components%2C%20and%20open%20source%20geospatial%20tools.',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
    twitterImage:
      'https://vinayakkulkarni.dev/og/projects.png?title=Projects&description=Maps%2C%20tile%20servers%2C%20Vue%20components%2C%20and%20open%20source%20geospatial%20tools.',
  });
</script>

<template>
  <main>
    <ProjectsSection />
  </main>
</template>
