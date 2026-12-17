import { createFileRoute } from '@tanstack/react-router';
import { RegisterPage } from '@/components/auth/RegisterPage';
export const Route=createFileRoute('/register')({ssr:false,head:()=>({meta:[{title:'הרשמה | Adam AI Electronics'}]}),component:RegisterPage});
