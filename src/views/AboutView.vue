<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <header class="bg-white px-8 py-10">
      <h1 class="text-xl">About Me</h1>
    </header>

        <main class="mx-auto grid max-w-4xl gap-6 px-6 py-8 md:grid-cols-2 md:gap-x-14">
            <div>
            <Avatar class="size-50 rounded-none">
                <AvatarImage
                src="https://github.com/shadcn.png"
                alt="プロフィール画像"
                class="rounded-none object-cover"
                />
                <AvatarFallback class="rounded-none">HT</AvatarFallback>
            </Avatar>

            <h1>Links</h1>

            <Button
            as-child
            variant="ghost"
            class="mt-4 h-16 w-40 gap-3 rounded-full bg-transparent text-2xl
                    transition-colors duration-150 hover:bg-black/5"
            >
                <a href="https://github.com/ht325ver0">
                    <img src="/github.svg" alt="" class="size-14 shrink-0" />
                    <h2>
                        GitHub
                    </h2>
                </a>
            </Button>
            </div>

            <div>
                <p class="profile-name whitespace-nowrap text-2xl leading-tight md:text-[48px]">
                <strong class="font-bold">Name:</strong> ht325
                </p>
                <p class="mt-2 text-xl text-gray-500">B4 Student</p>
            </div>
        </main>
  </div>
</template>