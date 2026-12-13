<script setup lang="ts">
  import type { ProductCardProps } from '@/types'
  import { techIcons } from '@/data/techIcons'
  import { AspectRatio } from '@/components/ui/aspect-ratio'
  import {
    Card,
    CardFooter,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card'
  import { Badge } from '@/components/ui/badge'

  const props = withDefaults(defineProps<ProductCardProps>(), {
    title: 'Card Title',
    description: 'Card Description',
    tags: () => ['Vue', 'TypeScript'],
    imageUrl: () => ['https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80'],
    imageAlt: () => ['Product Image'],
  })
</script>

<template>
  <AspectRatio :ratio="13 / 9" class="bg-muted rounded-lg group">
    <img
      :src=imageUrl[0]
      :alt=imageAlt[0]
      class="h-full w-full rounded-lg object-cover dark:brightness-[0.2] dark:grayscale"
    >
    <Card class="absolute 
        bottom-0
        left-0
        right-0
        min-h-1/2
        max-h-full
        overflow-hidden
        gap-2
        py-4
        bg-white/50 
        backdrop-blur-md 
        opacity-0 
        transition-opacity 
        duration-300 
        group-hover:opacity-100
        [@media(hover:none)]:opacity-100"
    >
        <CardHeader class="min-h-0 min-w-0 overflow-hidden px-4">
            <CardTitle class="line-clamp-2 break-words text-xl lg:text-3xl">{{ title }}</CardTitle>
            <div class="flex w-full flex-wrap content-start gap-1 max-h-[52px] overflow-hidden">
              <Badge
                  v-for="item in tags"
                  :key="item"
                  variant="outline"
                  class="h-6 gap-1 rounded-full px-2 text-xs [&>svg]:size-3 lg:h-7 lg:gap-2 lg:rounded-full lg:px-3 lg:text-sm lg:[&>svg]:size-4"
              >
                    <svg
                        v-if="techIcons.has(item)"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path :d="techIcons.get(item)" />
                    </svg>
                    {{ item }}
                </Badge>
            </div>
            </CardHeader>
            <CardFooter class="min-w-0 shrink-0 px-4 lg:py-10">
                <p class="line-clamp-2 w-full min-w-0 break-words text-base leading-5 text-sm lg:text-lg" :title="description">
                    {{ description }}
                </p>
            </CardFooter>
    </Card>
  </AspectRatio>
</template>
