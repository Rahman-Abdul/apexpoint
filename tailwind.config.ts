import type {Config} from 'tailwindcss';
export default {content:['./app/**/*.tsx','./components/**/*.tsx'],theme:{extend:{colors:{navy:'#102B46',gold:'#D5AA55',deep:'#091D30',mist:'#F5F7F8',slate2:'#64748B',line:'#E5E7EB'},fontFamily:{head:['var(--font-head)','sans-serif'],body:['var(--font-body)','sans-serif']}}},plugins:[]} satisfies Config;
