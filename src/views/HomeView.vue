<script setup lang="ts">
import ProductCard from '../components/ProductCard.vue'
import About from '@/components/About.vue';

import { products } from '@/data/products'

</script>

<template>
    <header class="bg-white px-8 py-30">
        <h1>PORTFOLIO</h1>
    </header>
    <!-- <div class="mx-auto grid max-w-4xl gap-6 px-6 py-8 md:grid-cols-2 md:gap-x-14 items-start md:grid-rows-[auto_1fr] w-full">
        <div class="md:col-start-1 md:row-start-1">
            <Avatar class="size-50 rounded-none">
                <AvatarImage
                    src="/ht_icon.jpg"
                    alt="プロフィール画像"
                    class="rounded-none object-cover"
                />
                <AvatarFallback class="rounded-none">HT</AvatarFallback>
            </Avatar>
            <div class="h-10 shrink-0" aria-hidden="true"></div>
        </div>
        <div class="min-w-0 md:col-start-2 md:row-start-1">
            <p class="profile-name whitespace-nowrap text-2xl leading-tight text-shadow-lg md:text-[48px]">
                <strong class="font-bold">Name:</strong> <span class="font-normal">ht325</span>
            </p>
            <p class="mt-2 text-[length:clamp(0.875rem,0.65rem_+_1vw,1.25rem)] text-gray-500">B4 Student</p>
            <p></p>
        
        </div>
        
    </div> -->
    <div class="w-full">
        <About />
    </div>
    <header class="bg-white px-8 py-30">
        <h1>About the Work</h1>
    </header>
        <div class="grid grid-cols-1 gap-x-6 gap-y-20 px-4 py-10 lg:grid-cols-3 lg:px-20">
            <RouterLink
                v-for="product in products"
                :key="product.slug"
                :to="{ name: 'work-detail', params: { slug: product.slug } }"
            >
            <ProductCard v-bind="product" />
            </RouterLink>
        </div>
</template>
