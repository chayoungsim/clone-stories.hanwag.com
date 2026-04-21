import { Hourglass, Lightbulb, MountainSnow, HousePlus, Footprints } from 'lucide-react';

// 섹션 아이콘 공통 스타일
const ICON_PROPS = { color: '#d51130', size: 60, strokeWidth: 1.5 } as const;

export const SECTION_CONFIG = {
    knowHow :{
        title :'Know how',
        icon : <Footprints {...ICON_PROPS} />
    },
    productStories: {
        title: 'Product stories',
        icon: <Hourglass {...ICON_PROPS} />,
    },
    inspiration: {
        title: 'INSPIRATION',
        icon: <Lightbulb {...ICON_PROPS} />,
    },
    solePeople: {
        title: 'SOLE PEOPLE',
        icon: <MountainSnow {...ICON_PROPS} />,
    },
    insideHanwag: {
        title: 'INSIDE HANWAG',
        icon: <HousePlus {...ICON_PROPS} />,
    },
} satisfies Record<string, { title: string; icon: React.ReactNode }>;

export type SectionKey = keyof typeof SECTION_CONFIG;
