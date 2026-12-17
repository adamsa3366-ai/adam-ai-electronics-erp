import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Image } from '@/components/ui/image';

export default function ProductGallery({name,photos}) {
  const [selected,setSelected] = useState(photos[0]);
  const [failed,setFailed] = useState([]);
  const [open,setOpen] = useState(false);
  const [detail,setDetail] = useState(false);
  const available = photos.filter(url=>!failed.includes(url));
  const index = Math.max(0,available.indexOf(selected));
  const caption = available.length === 1 ? 'צילום המוצר מהמקור' : `תמונה ${index+1} מתוך ${available.length}`;
  const photo = available[index];
  function move(direction) {setSelected(available[(index+direction+available.length)%available.length]);}
  function markFailed() {setFailed(previous=>previous.includes(photo)?previous:[...previous,photo]);}
  function onKeyDown(event) {
    if (available.length < 2) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    move(event.key==='ArrowLeft' ? 1 : -1);
  }
  if (!photo) return <div className="aai-empty" role="status"><p>תמונות המוצר אינן זמינות כרגע.</p></div>;
  return <section className="aai-gallery" aria-label="תמונות המוצר" onKeyDown={onKeyDown}>
    <div className="aai-gallery-stage">
      <button className="aai-gallery-main" onClick={()=>setOpen(true)} aria-label={`הגדלת ${caption}`}>
        <Image key={photo} src={photo} alt={`${name}, ${caption}`} fittingType="fit" onError={markFailed} />
        <span className="aai-gallery-zoom"><ZoomIn size={18}/></span>
      </button>
      {available.length > 1 && <>
        <button className="aai-gallery-prev" onClick={()=>move(-1)} aria-label="תמונה קודמת"><ChevronRight size={20}/></button>
        <button className="aai-gallery-next" onClick={()=>move(1)} aria-label="תמונה הבאה"><ChevronLeft size={20}/></button>
      </>}
    </div>
    {available.length > 1 && <div className="aai-thumbs" aria-label="בחירת תמונה">
      {available.map((src,i)=><button key={src} onClick={()=>setSelected(src)} aria-pressed={i===index} aria-label={`תמונה ${i+1}`}>
        <Image src={src} alt="" fittingType="fit" loading="lazy"/>
      </button>)}
      <span className="aai-image-count" role="status">{caption}</span>
    </div>}
    {available.length === 1 && <p className="aai-image-count aai-single-photo">צילום אחד זמין · לחצו להגדלה</p>}
    <Dialog open={open} onOpenChange={value=>{setOpen(value);if(!value)setDetail(false);}}>
      <DialogContent className="aai-gallery-modal" onKeyDown={onKeyDown} dir="rtl">
        <DialogTitle>{name}</DialogTitle><DialogDescription>{caption}</DialogDescription>
        <div className={detail?'aai-gallery-zoomed':undefined}>
          <Image key={photo} src={photo} alt={`${name}, ${caption}`} fittingType="fit" onError={markFailed}/>
        </div>
        {available.length === 1 && <button className="aai-cta aai-cta-outline" aria-pressed={detail} onClick={()=>setDetail(!detail)}>{detail?'תמונה מלאה':'הגדלת פרטים'}</button>}
        {available.length > 1 && <div className="aai-gallery-controls">
          <button onClick={()=>move(-1)}><ChevronRight size={18}/> תמונה קודמת</button>
          <button onClick={()=>move(1)}>תמונה הבאה <ChevronLeft size={18}/></button>
        </div>}
      </DialogContent>
    </Dialog>
  </section>;
}
