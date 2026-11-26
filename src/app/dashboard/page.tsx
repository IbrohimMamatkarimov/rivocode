"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Flame, Terminal, FolderKanban, Play, Braces } from "lucide-react";
import { RobotMascot } from "@/components/companions/RobotMascot";
import { AppShell } from "@/components/layout/AppShell";
import { CodeWorkbench } from "@/components/dashboard/CodeWorkbench";
import { LanguageLogo } from "@/lib/language-logos";
import { courses, challenges } from "@/lib/mock-data";
import { useLanguage } from "@/components/theme/LanguageProvider";
import { useLearningProgress } from "@/components/progress/LearningProgressProvider";
export default function DashboardPage(){
 const {t,lang}=useLanguage();const uz=lang==="uz";const {stats,weeklyActivity,getCourseProgress,isLessonComplete}=useLearningProgress();
 const started=courses.filter(course=>{const p=getCourseProgress(course);return p.completedLessons>0&&p.progress<100;});
 const current=started[0]||courses.find(course=>course.slug==="javascript-fundamentals")||courses[0];
 const progress=getCourseProgress(current);const next=current.sections.flatMap(section=>section.lessons).find(lesson=>!isLessonComplete(lesson.id));
 const nextLessonHref = next ? "/lessons/" + next.id : "/courses/" + current.slug;
 const maxMinutes=Math.max(1,...weeklyActivity.map(day=>day.minutes));
 const totalMinutes=weeklyActivity.reduce((sum,day)=>sum+day.minutes,0);
 const recommended=[current,...courses.filter(course=>course.id!==current.id)].slice(0,3);
 const challenge=challenges.find(item=>item.id==="fizz-buzz")||challenges[0];
 return <AppShell><div className="rivo-dashboard-v2">
 <section className="rivo-launchpad" onPointerMove={event=>{if(event.pointerType!=="mouse"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const b=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty("--stage-x",((event.clientX-b.left)/b.width-.5)*6+"deg");event.currentTarget.style.setProperty("--stage-y",(.5-(event.clientY-b.top)/b.height)*4+"deg");}}>
 <div className="rivo-launchpad__copy"><p><span/><Braces size={13}/>{uz?"KOD MAYDONI":"CODE STUDIO"}</p><h1>{uz?"Keling, kod yozamiz.":"Let’s code."}</h1><span>{next ? `${uz ? "Keyingi dars" : "Up next"} · ${next.title}` : (uz ? "Yakunlangan darslarni takrorlang." : "Review your completed lessons.")}</span>
 <div className="rivo-launchpad__actions"><Link href={nextLessonHref}>{uz?(progress.completedLessons?"Davom etish":"Boshlash"):(progress.completedLessons?"Continue":"Start")}<ArrowRight size={15}/></Link><Link href="/courses">{uz?"Kurslar":"Courses"}<ArrowUpRight size={14}/></Link></div>
</div>
 <div className="rivo-studio-scene" aria-hidden="true"><div className="rivo-stage-grid"/><span className="rivo-stage-orbit"/><span className="rivo-stage-orbit rivo-stage-orbit--two"/><div className="rivo-code-chip rivo-code-chip--html"><small><i/> index.html</small><code>&lt;main&gt;<span>your idea</span>&lt;/main&gt;</code></div><div className="rivo-code-chip rivo-code-chip--js"><small><i/> main.js</small><code><em>const</em> next = build();</code></div><div className="rivo-code-chip rivo-code-chip--css"><small><i/> style.css</small><code>border-radius: <span>16px</span>;</code></div><RobotMascot className="rivo-stage-bot"/><span className="rivo-stage-caption"><span/>Rivo <code>&lt;/&gt;</code></span></div>
 </section>
 <div className="rivo-stat-rail">{[{icon:Flame,value:stats.streakDays,label:t("stat_streak")},{icon:CheckCircle2,value:stats.completedLessons,label:t("stat_lessons")},{icon:Clock,value:stats.hoursLearned,label:t("stat_hours")},{icon:FolderKanban,value:stats.projectsCompleted,label:t("stat_projects")}].map(item=><div key={item.label}><item.icon size={17}/><span><strong>{item.value}</strong><small>{item.label}</small></span></div>)}</div>
 <div className="rivo-workspace-columns"><div className="rivo-workspace-main">
 <section className="rivo-resume-card rivo-resume-card--visual"><Link href={nextLessonHref} className="rivo-course-cover">{current.videoId&&<img src={"https://img.youtube.com/vi/"+current.videoId+"/hqdefault.jpg"} alt="" loading="lazy" onError={event=>{event.currentTarget.style.display="none";}}/>}<span className="rivo-cover-play"><Play size={19} fill="currentColor"/></span><span className="rivo-cover-label">{uz?"KEYINGI DARS":"YOUR NEXT LESSON"}</span></Link><div className="rivo-resume-details"><div className="rivo-resume-card__top"><span className="rivo-eyebrow">{progress.completedLessons?uz?"TO‘XTAGAN JOYDAN DAVOM ETING":"PICK UP WHERE YOU LEFT OFF":uz?"BIRINCHI QADAM":"YOUR FIRST STEP"}</span>{next&&<span className="rivo-lesson-duration"><Clock size={12}/>{next.durationMinutes} {uz?"daqiqa":"min"}</span>}</div>
 <div className="rivo-resume-card__content"><LanguageLogo courseId={current.slug} className="h-14 w-14 shrink-0"/><div><h2>{current.title}</h2><p>{next?.title||(uz?"Kursni qayta ko‘rib chiqing":"Revisit your completed lessons")}</p></div><Link href={nextLessonHref}>{progress.completedLessons?t("btn_continue_learning"):t("btn_start_learning")}<ArrowRight size={15}/></Link></div>
 <div className="rivo-resume-progress"><span><i style={{width:progress.progress+"%"}}/></span><small>{progress.completedLessons}/{current.sections.flatMap(section=>section.lessons).length} {t("lessons_suffix")}<b>{progress.progress}%</b></small></div></div></section>
 <CodeWorkbench/>
 <section className="rivo-course-shelf"><div className="rivo-section-heading"><div><p className="rivo-eyebrow">{uz?"O‘Z YO‘LINGIZ":"YOUR LEARNING ROUTE"}</p><h2>{uz?"Bitta mahoratni tanlang.":"Choose a skill to grow."}</h2></div><Link href="/courses">{t("btn_view_all")}<ArrowRight size={13}/></Link></div><div className="rivo-shelf-grid">{recommended.map(course=>{const p=getCourseProgress(course);return <Link key={course.id} href={"/courses/"+course.slug} className="rivo-shelf-card" data-category={course.category}><div><LanguageLogo courseId={course.slug} className="h-9 w-9"/><ArrowUpRight size={16}/></div><h3>{course.title}</h3><p>{course.sections.flatMap(section=>section.lessons).length} {t("lessons_suffix")}</p><span className="rivo-shelf-track"><i style={{width:p.progress+"%"}}/></span><small>{p.progress}% {t("lessons_complete")}</small></Link>;})}</div></section>
 </div><aside className="rivo-workspace-aside">
 <section className="rivo-activity-card"><div className="rivo-section-heading"><span className="rivo-eyebrow">{uz?"HAFTALIK FAOLLIK":"THIS WEEK"}</span><Link href="/progress" aria-label={uz?"Natijalarni ochish":"Open progress"}><ArrowUpRight size={16}/></Link></div><strong className="rivo-activity-total"><span>{totalMinutes}</span><small>{uz?"daqiqa":"min"}</small></strong><p>{uz?"Yakunlangan darslar asosida":"Based on completed lessons"}</p><div className="rivo-activity-chart">{weeklyActivity.map((day,i)=><div key={i}><span title={day.minutes+" min"}><i style={{height:Math.max(3,day.minutes/maxMinutes*100)+"%"}} data-empty={day.minutes===0}/></span><small>{(uz?["Du","Se","Ch","Pa","Ju","Sh","Ya"]:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"])[i]}</small></div>)}</div></section>
 <section className="rivo-challenge-card"><div className="rivo-challenge-icon"><Terminal size={20}/></div><p className="rivo-eyebrow">{uz?"AMALIY MASHQ":"PUT IT INTO PRACTICE"}</p><h2>{challenge.title}</h2><p>{challenge.description}</p><div><span>{challenge.track}</span><span>{challenge.difficulty}</span></div><Link href={"/practice/"+challenge.id}>{uz?"Mashqni ochish":"Open challenge"}<ArrowRight size={15}/></Link></section>
 <Link href="/projects" className="rivo-project-note"><FolderKanban size={20}/><div><strong>{uz?"Bilimingizni loyihaga aylantiring":"Turn knowledge into a project"}</strong><span>{uz?"Mustaqil yaratish uchun g‘oyalar":"Ideas for building on your own"}</span></div><ArrowUpRight size={16}/></Link>
 </aside></div></div></AppShell>;
}
