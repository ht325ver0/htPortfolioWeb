<script setup lang="ts">
import type { NavigationItem } from '@/types'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'


const navItems: NavigationItem[] = [
//   { name: 'Home', url: '/' },
//   { name: 'History', url: '/history' },
//   { name: 'About Me', url: '/about' },
]

</script>


<template>
    <header
        class="sticky top-0 flex h-15 w-full items-center gap-4 bg-white/50 p-4
            backdrop-blur-md max-sm:gap-1 max-sm:px-3 z-50" 
    >
    <h2 class="mr-auto text-3xl font-bold max-sm:text-xl">
        <router-link to="/">Portfolio</router-link>
    </h2>

    <template v-for="(item, index) in navItems" :key="item.name">
        <Button as-child variant="ghost" size="lg" class="max-sm:px-2 max-sm:text-xs">
            <router-link :to="item.url">{{ item.name }}</router-link>
        </Button>
        <Separator
            v-if="index < navItems.length - 1"
            orientation="vertical"
            class="max-sm:hidden"
        />
    </template>
    </header>
</template>
