<script setup lang="ts">
    import ProductCard from '../components/ProductCard.vue'
    import About from '@/components/About.vue';

    import { products } from '@/data/products'

</script>

<template>
    <header class="bg-white px-4 py-10 sm:px-8 lg:py-16">
        <h1 class="text-3xl leading-tight lg:text-4xl">PORTFOLIO</h1>
    </header>
    <div class="w-full">
        <About />
    </div>
    <header class="bg-white px-8 py-30">
        <h1>About the Work</h1>
    </header>
        <div class="grid grid-cols-1 gap-x-6 gap-y-12 px-4 py-8
            md:grid-cols-2 md:px-8
            xl:grid-cols-3 xl:px-12"
        >
            <RouterLink
                v-for="product in products"
                :key="product.slug"
                :to="{ name: 'work-detail', params: { slug: product.slug } }"
            >
            <ProductCard v-bind="product" />
            </RouterLink>
        </div>
</template>
