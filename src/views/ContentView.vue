<script setup lang="ts">

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

import { Badge } from '@/components/ui/badge'

import {
  siReact,
  siFirebase,
  siSupabase,
  siFlutter,
  siVuedotjs,
} from 'simple-icons'

interface ContentProps {
  title?: string
  description?: string
  skills?: { name: string; path: string; }[]
  imageUrls?: string[]
  imageAlt?: string
}
const props = withDefaults(defineProps<ContentProps>(), {
    title: 'Content Title',
    description: 'Card Description.............................................................',
    skills: () => [ 
        { name: 'React', path: siReact.path },
        { name: 'Firebase', path: siFirebase.path },
        { name: 'Supabase', path: siSupabase.path },
        { name: 'Flutter', path: siFlutter.path },
        { name: 'Vue', path: siVuedotjs.path },
    ],
    imageUrls: () => [
            'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80',
            'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80',
],
  imageAlt: 'Product Image',
})

</script>

<template>
    <div class="w-full px-4 pb-12 pt-8 sm:px-8 lg:px-12">
    <header class="pt-16 pb-10 sm:pt-20">
        <h1 class="content-heading font-semibold">About Me</h1>
        <div class="mt-6 flex flex-wrap gap-3">
            <Badge
                v-for="skill in skills"
                :key="skill.name"
                variant="outline"
                class="gap-2 rounded-full px-3 py-1.5 text-sm sm:text-base [&>svg]:size-4 sm:[&>svg]:size-5"
            >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path :d="skill.path" />
                </svg>
                {{ skill.name }}
            </Badge>
        </div>
    </header>

    <main class="mx-auto grid w-full items-start gap-4">
        <div class="mt-8 flex w-full justify-center">
        <Carousel class="mx-auto w-full max-w-[320px] sm:max-w-none">
            <CarouselContent>
            <CarouselItem
            v-for="(imageUrl, index) in imageUrls"
            :key="index"
            >
                <div class="h-[400px] overflow-hidden rounded-xl sm:h-[200px] lg:h-[750px]">
                <img
                    :src="imageUrl"
                    :alt="imageAlt"
                    class="block h-full w-full object-contain"
                />
                </div>
            </CarouselItem>
            </CarouselContent>
            <CarouselPrevious class="left-3 size-10" />
            <CarouselNext class="right-3 size-10" />
        </Carousel>
    </div>

      <h2 class="mt-6 text-2xl font-semibold sm:text-3xl">{{ title }}</h2>
      <p class="mt-3 text-lg leading-relaxed break-words">{{ description }}</p>
    </main>
  </div>
</template>

<style scoped>
.content-heading {
  font-size: clamp(2.5rem, 6vw, 3.5rem);
}
</style>
