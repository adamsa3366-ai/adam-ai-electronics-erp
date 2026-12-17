import { createFileRoute } from '@tanstack/react-router';
import AssistantPage from '@/components/erp/AssistantPage';
export const Route=createFileRoute('/_authed/assistant')({head:()=>({meta:[{title:'עוזר החנות | Adam AI Electronics'}]}),component:AssistantPage});
