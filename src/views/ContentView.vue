<script setup lang="ts">
    import { computed, ref, watch } from 'vue'
    import type { ContentProps } from '@/types'
    import { products } from '@/data/products'
    import { techIcons } from '@/data/techIcons'
    import { Badge } from '@/components/ui/badge'
    import { Button } from '@/components/ui/button'
    import type { CarouselApi } from '@/components/ui/carousel'
    import {
        Carousel,
        CarouselContent,
        CarouselItem,
        CarouselNext,
        CarouselPrevious,
    } from '@/components/ui/carousel'
    import {
        Dialog,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
        DialogTrigger,
    } from '@/components/ui/dialog'

    const props = defineProps<ContentProps>()
    const product = computed(() => products.find(product => product.slug === props.slug))

    const api = ref<CarouselApi>()
    const totalCount = ref(0)
    const current = ref(0)

    function setApi(value: CarouselApi) {
        api.value = value
    }

    watch(api, (carouselApi, _previousApi, onCleanup) => {
        if (!carouselApi)
            return

        const updatePagination = () => {
            totalCount.value = carouselApi.scrollSnapList().length
            current.value = carouselApi.selectedScrollSnap() + 1
        }

        updatePagination()
        carouselApi.on('select', updatePagination)
        carouselApi.on('reInit', updatePagination)

        onCleanup(() => {
            carouselApi.off('select', updatePagination)
            carouselApi.off('reInit', updatePagination)
        })
    })
</script>

<template>
    <div class="mx-auto w-full px-4 pb-2 sm:px-8 lg:px-12">
    <template v-if="product">
    <header class="pt-16 pb-10 sm:pt-20">
        <Button as-child variant="ghost" class="mb-4 lg:text-[25px]">
            <RouterLink :to="{ name: 'home' }"> ←　作品一覧へ戻る </RouterLink>
        </Button>
        <h1 class="content-heading font-semibold">{{ product.title }}</h1>
        <div class="mt-6 flex flex-wrap gap-3">
            <Badge
                v-for="tag in product.tags"
                :key="tag"
                variant="outline"
                class="gap-2 rounded-full px-3 py-1.5 text-sm sm:text-base [&>svg]:size-4 sm:[&>svg]:size-5"
            >
                <svg v-if="techIcons.has(tag)" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path :d="techIcons.get(tag)" />
                </svg>
                {{ tag }}
            </Badge>
        </div>
        <div class="flex w-full flex-wrap gap-2 pt-4">
            制作時期：{{ product.date }}
        </div>
    </header>

    <main class="mx-auto grid w-full grid-cols-1 items-start gap-4">
        <div v-if="product.imageUrl?.length" class="min-w-0 w-full">
        <Carousel :key="product.slug" :opts="{ loop: true }" class="mx-auto w-full max-w-[320px] sm:max-w-none" @init-api="setApi">
            <CarouselContent>
                <CarouselItem
                    v-for="(imageUrl, index) in product.imageUrl"
                    :key="index"
                    class=" lg:basis-2/3"
                >
                <Dialog>
                    <DialogTrigger>
                        <button type="button" class="h-auto overflow-hidden rounded-xl sm:h-[200px] lg:h-[750px]">
                            <img
                                :src="imageUrl"
                                :alt="product.imageAlt?.[index] ?? product.imageAlt?.[0] ?? product.title ?? ''"
                                class="block h-auto h-full w-full object-contain sm:h-full"
                            />
                        </button>
                    </DialogTrigger>
                    <DialogContent class="w-[95vw] max-w-[95vw] sm:max-w-[95vw] p-4">
                        <img
                            :src="imageUrl"
                            :alt="product.imageAlt?.[index] ?? product.title"
                            class="mx-auto h-auto max-h-[85vh] w-full object-contain"
                        />
                    </DialogContent>
                </Dialog>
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
            sm:max-w-none md:w-1/2 lg:w-7/10 whitespace-pre-line"
        >
            {{ product.description }}
        </p>
        <section
            v-if="product.link?.length"
            class="mx-auto mt-8 w-full max-w-[320px] sm:max-w-none md:w-1/2 lg:w-7/10"
            aria-labelledby="work-links-heading"
        >
            <h2 id="work-links-heading" class="text-2xl leading-tight text-shadow-lg md:text-[48px]">
                Links
            </h2>
            <ul class="mt-4 list-disc space-y-3 pl-6 text-lg leading-relaxed">
                <li v-for="url in product.link" :key="url" class="break-words">
                    <a
                        :href="url"
                        class="text-blue-600 underline underline-offset-4 hover:text-blue-800"
                    >
                        {{ url }}
                    </a>
                </li>
            </ul>
        </section>
    </main>
    </template>
    <main v-else class="mx-auto max-w-xl py-20">
        <h1 class="content-heading font-semibold">作品が見つかりません</h1>
        <p class="mt-4">URLを確認するか、作品一覧から選び直してください。</p>
        <Button as-child class="mt-6">
            <RouterLink :to="{ name: 'home' }">作品一覧へ戻る</RouterLink>
        </Button>
    </main>
    </div>
    <footer>
        <div class="h-50"/>
    </footer>
</template>

<style scoped>
.content-heading {
  font-size: clamp(2.5rem, 6vw, 3.5rem);
}
</style>
