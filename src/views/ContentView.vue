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

import type { CarouselApi } from '@/components/ui/carousel'
import { watchOnce } from '@vueuse/core'
import { ref } from 'vue'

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
            'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80',
    ],
    imageAlt: 'Product Image',
    })

    const api = ref<CarouselApi>()
    const totalCount = ref(0)
    const current = ref(0)
    function setApi(val: CarouselApi) {
    api.value = val
    }
    watchOnce(api, (api) => {
    if (!api)
        return
    totalCount.value = api.scrollSnapList().length
    current.value = api.selectedScrollSnap() + 1
    api.on('select', () => {
        current.value = api.selectedScrollSnap() + 1
    })
    })

</script>

<template>
    <div class="w-full px-4 pb-12 pt-8 sm:px-8 lg:px-12">
    <header class="pt-16 pb-10 sm:pt-20">
        <Button type="button" variant="ghost" class="mb-4 gap-2 text-[25px]" @click="$router.back()">
        <span aria-hidden="true">←</span>
            Back
        </Button>
        <h1 class="content-heading font-semibold">{{ title }}</h1>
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
        <div class="mt-8 w-full">
        <Carousel :opts="{ loop: true }" class="mx-auto w-full max-w-[320px] sm:max-w-none" @init-api="setApi">
            <CarouselContent>
            <CarouselItem
            v-for="(imageUrl, index) in imageUrls"
            :key="index"
            class="md:basis-1/2 lg:basis-7/10"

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
        <div class="mt-2 flex justify-center">
            <button
                v-for="page in totalCount"
                :key="page"
                type="button"
                class="grid size-8 place-items-center rounded-full"
                :aria-label="`${page}ページ目を表示`"
                :aria-current="current === page ? 'true' : undefined"
                @click="api?.scrollTo(page - 1)"
            >
                <span
                    class="size-2 rounded-full"
                    :class="current === page ? 'bg-gray-900' : 'bg-gray-300'"
                ></span>
            </button>
        </div>
    </div>
        <p class="mx-auto mt-3 w-full max-w-[320px] break-words text-lg leading-relaxed
            sm:max-w-none md:w-1/2 lg:w-7/10"
        >
            {{ description }}
        </p>
    </main>
    </div>
</template>

<style scoped>
.content-heading {
  font-size: clamp(2.5rem, 6vw, 3.5rem);
}
</style>
