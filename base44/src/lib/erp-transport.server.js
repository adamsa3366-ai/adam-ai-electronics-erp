import { secrets } from 'base44:runtime';
import { timingSafeEqual } from 'node:crypto';

export const runtimeRecordId='REPLACE_RUNTIME_RECORD';
export function validOrigin(value) {
  return typeof value==='string' && /^https:\/\/[a-f0-9]{8,64}\.app\.lhr\.life$/.test(value);
}
export function verifyTransportKey(request) {
  const expected=secrets.get('ERP_API_KEY');
  const supplied=request.headers.get('x-erp-api-key')??'';
  if(!expected || supplied.length>256)return false;
  const left=Buffer.from(expected);const right=Buffer.from(supplied);
  return left.length===right.length && timingSafeEqual(left,right);
}
export async function liveOrigin(context) {
  const state=await context.getBase44().asServiceRole.entities.ErpRuntimeEndpoint.get(runtimeRecordId);
  const age=Date.now()-Date.parse(state.lastSeenAt);
  if(!validOrigin(state.origin) || !Number.isFinite(age) || age<0 || age>300000)throw new Error('Transport unavailable');
  return state.origin;
}
export async function boundedText(request,max) {
  if(Number(request.headers.get('content-length')??0)>max)throw new Error('Body too large');
  if(!request.body)return '';
  const reader=request.body.getReader();const chunks=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>max){await reader.cancel();throw new Error('Body too large');}chunks.push(value);}
  const body=new Uint8Array(size);let offset=0;for(const chunk of chunks){body.set(chunk,offset);offset+=chunk.length;}
  return new TextDecoder().decode(body);
}
