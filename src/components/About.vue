<script setup lang="ts">
    import type { Skill } from '@/types'
    import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
    import { Button } from '@/components/ui/button'
    import { Badge } from '@/components/ui/badge'
    import { Minus, Plus } from '@lucide/vue'
    import {
        Collapsible,
        CollapsibleTrigger,
        CollapsibleContent,
    } from '@/components/ui/collapsible'

    import {
        siReact,
        siSupabase,
        siFlutter,
        siVuedotjs,
        siDjango,
    } from 'simple-icons'

    const skills: Skill[] = [
        { name: 'React', path: siReact.path },
        { name: 'Flutter', path: siFlutter.path },
        { name: 'Dajango', path: siDjango.path },
        { name: 'Vue', path: siVuedotjs.path },
        { name: 'Supabase', path: siSupabase.path },
    ]

    import { ref } from 'vue'

    const moreOpen = ref(false)

    const base = import.meta.env.BASE_URL

    </script>

    <style scoped>
        .skill-badge {
        height: clamp(28px, 21px + 1.85vw, 40px);
        font-size: clamp(12px, 9px + 0.9vw, 18px);
        padding-inline: 0.75em;
    }

    .skill-badge > svg {
        width: 1.25em;
        height: 1.25em;
    }
    .github-button {
        height: clamp(44px, 30px + 3.4vw, 64px);
        min-width: clamp(120px, 95px + 6.5vw, 160px);
        width: fit-content;
        gap: clamp(8px, 5px + 0.8vw, 12px);
        font-size: clamp(16px, 11px + 1.3vw, 24px);
        padding-inline: 0.25em;
    }

    .github-button > img {
        width: clamp(32px, 17px + 3.9vw, 56px);
        height: auto;
    }
</style>

<template>
    <div class="bg-gray-100">
        <main class="mx-auto grid max-w-4xl gap-4 px-6 py-8 md:grid-cols-2 md:gap-x-14 items-start md:grid-rows-[auto_1fr]">
            <div class="md:col-start-1 md:row-start-1">
                <Avatar class="size-36 rounded-none">
                <AvatarImage
                        :src="`${base}ht_icon.jpg`"
                        alt="プロフィール画像"
                        class="rounded-none object-cover"
                    />
                    <AvatarFallback class="rounded-none">HT</AvatarFallback>
                </Avatar>
                <div class="h-10 shrink-0" aria-hidden="true"></div>
            </div>
            <div class="min-w-0 md:col-start-2 md:row-start-1 md:row-span-2">
                <p class="profile-name whitespace-nowrap text-2xl leading-tight text-shadow-lg md:text-[32px]">
                    <strong class="font-bold">Name:</strong> <span class="font-normal">ht325</span>
                </p>
                <p class="mt-2 text-[length:clamp(0.875rem,0.65rem_+_1vw,1.25rem)] text-gray-500">B4 Student</p>
                <div class="h-10 lg:h-16 shrink-0" aria-hidden="true"></div>
                <p class="profile-name whitespace-nowrap text-2xl leading-tight text-shadow-lg md:text-[32px]"> Skils : </p>
                <div class="flex flex-wrap gap-2">
                    <Badge
                        v-for="skill in skills"
                            :key="skill.name"
                            variant="outline"
                            class="skill-badge gap-2 rounded-full">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path :d="skill.path" />
                        </svg>
                        {{ skill.name }}
                    </Badge>
                </div>
            </div>
            <div class="md:col-start-1 md:row-start-2">
                <p class="profile-name whitespace-nowrap text-2xl leading-tight text-shadow-lg md:text-[48px]">
                    Links
                </p>
                <Button
                    as-child
                    variant="ghost"
                    class="github-button mt-4 rounded-full bg-transparent transition-colors duration-150 hover:bg-black/5"
                >
                    <a href="https://github.com/ht325ver0">
                        <img :src="`${base}github.svg`" alt="" class="shrink-0" />
                        <span>GitHub</span>
                    </a>
                </Button>
            </div>
            <div class="md:col-span-2">
                <Collapsible v-model:open="moreOpen" class="mx-auto mt-6 max-w-4xl px-6">
                    <CollapsibleContent class="mt-4 pb-8">
                        <ul class="list-disc space-y-3 pl-6 lg:text-xl">
                            <li><strong>所属：</strong>法政大学 情報科学部学部4年生</li>
                                <li>
                                    <strong>活動</strong>
                                    <ul class="list-[circle] pl-6">
                                        <li>計算技術研究会(サークル)
                                            <ul class="list-[square] pl-6">
                                                <li>2025年度 サークル会計 </li>
                                                <li>2025年度 アプリ班班長 </li>
                                                <li>2025年度 技術連盟副委員長 </li>
                                            </ul>
                                        </li>
                                        <li>塾講師(バイト)
                                            <ul class="list-[square] pl-6">
                                                <li>2024~現在　主任講師 </li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                            <li><strong>開発分野：</strong>Web・モバイルアプリケーション開発</li>
                            <li><strong>研究分野：</strong>プログラミング/ソフトウェア工学/双方向変換</li>
                            <li><strong>研究内容：</strong>合流・循環構造を扱う双方向変換処理系の拡張</li>
                            <li><strong>進路：</strong>弊大学院情報科学研究科進学予定</li>
                        </ul>
                    </CollapsibleContent>
                    <CollapsibleTrigger as-child>
                        <Button
                            variant="outline"
                            size="lg"
                            class="mx-auto flex h-12 min-w-40 w-fit gap-3 rounded-full border-gray-300 bg-white px-8 text-lg font-semibold text-gray-900 shadow-sm transition-[background-color,color,box-shadow] duration-200 hover:bg-gray-900 hover:text-white hover:shadow-md"
                        >
                            <span>{{ moreOpen ? 'Less' : 'More' }}</span>
                            <component :is="moreOpen ? Minus : Plus" class="size-5" aria-hidden="true" />
                        </Button>
                    </CollapsibleTrigger>
                </Collapsible>
            </div>

        </main>
    </div>
</template>
