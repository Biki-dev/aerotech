import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import './Team.css';

const coreTeam = [
    { name: 'Amlanjyoti', role: 'Aerotech Head', image: 'https://res.cloudinary.com/dnmobechs/image/upload/v1790091019/IMG_20260628_105813.jpg_2_-removebg-preview_fk1bgy.png' },
    { name: 'Biki', role: 'Technical', image: 'https://res.cloudinary.com/dnmobechs/image/upload/v1790091182/ChatGPT_Image_Sep_21_2026_01_03_58_PM_fpgswf.png' },
    { name: 'Ipshita', role: 'PR', image: 'https://res.cloudinary.com/dnmobechs/image/upload/v1790092212/IMG_20260913_135616.jpg_1_-Photoroom_gnajgs.png' },
    { name: 'Tushar', role: 'Motion', image: 'https://res.cloudinary.com/dnmobechs/image/upload/v1790092148/IMG_20260913_135743.jpg_3_-Photoroom_obhudj.png' },
    { name: 'Akashdeep', role: 'Finance', image: 'https://res.cloudinary.com/dnmobechs/image/upload/v1790091046/IMG_1114_1_-Photoroom_u0oywd.png' },
    { name: 'Himanshu', role: 'Management', image: 'https://res.cloudinary.com/dnmobechs/image/upload/v1790091120/ChatGPT_Image_Sep_21_2026_02_08_34_PM_xqg3r5.png' },
    { name: 'Swapnali', role: 'Graphics', image: 'https://res.cloudinary.com/dnmobechs/image/upload/v1790092261/IMG_20260913_140201.jpg_2_-removebg-preview_fiqkk2.png' },
    { name: 'Mung Chung', role: 'Content Manager', image: 'https://res.cloudinary.com/dnmobechs/image/upload/v1790090973/EVENT_HEAD-removebg-preview_tluflu.png' },
];

function TeamParticles() {
    const mountRef = useRef(null);
    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return undefined;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
        camera.position.z = 8;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);
        const count = 260;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i += 1) {
            const radius = 3.2 + Math.random() * 3.3;
            const angle = Math.random() * Math.PI * 2;
            positions[i * 3] = Math.cos(angle) * radius;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 4.8;
            positions[i * 3 + 2] = Math.sin(angle) * radius * 0.42;
        }
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({ color: 0x7bc144, size: 0.025, transparent: true, opacity: 0.44, sizeAttenuation: true });
        const particles = new THREE.Points(geometry, material);
        scene.add(particles);
        const resize = () => {
            const { width, height } = mount.getBoundingClientRect();
            camera.aspect = width / Math.max(height, 1);
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
        };
        resize();
        window.addEventListener('resize', resize);
        let frame;
        const animate = () => {
            particles.rotation.y += 0.0008;
            particles.rotation.x = Math.sin(Date.now() * 0.00015) * 0.06;
            renderer.render(scene, camera);
            frame = requestAnimationFrame(animate);
        };
        animate();
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', resize);
            geometry.dispose();
            material.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);
    return <div className="team-particles" ref={mountRef} aria-hidden="true" />;
}

function MemberCard({ member, index, filled, finalState }) {
    return (
        <article className={`team-slot ${filled ? 'is-filled' : ''} ${finalState ? 'is-final' : ''}`}>
            <div className="team-slot__image-wrap">
                {filled ? <img src={member.image} alt="" className="team-slot__image" /> : <span className="team-slot__ghost">0{index + 1}</span>}
                <span className="team-slot__index">0{index + 1}</span>
            </div>
            <div className="team-slot__meta">
                <strong>{member.name}</strong>
                <span>{member.role}</span>
            </div>
        </article>
    );
}

export default function Team() {
    const sectionRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [reducedMotion] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    useEffect(() => {
        const updateProgress = () => {
            const section = sectionRef.current;
            if (!section) return;
            const distance = section.offsetHeight - window.innerHeight;
            const next = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / Math.max(distance, 1)));
            setScrollProgress(next);
        };
        updateProgress();
        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress);
        return () => {
            window.removeEventListener('scroll', updateProgress);
            window.removeEventListener('resize', updateProgress);
        };
    }, []);
    const sequencePosition = reducedMotion ? 9.5 : scrollProgress * 10.5;
    const activeIndex = Math.min(coreTeam.length - 1, Math.floor(sequencePosition));
    const finalState = sequencePosition >= 8.65;
    const currentMember = coreTeam[activeIndex];
    const memberProgress = Math.min(1, sequencePosition - activeIndex);
    return (
        <section id="team" ref={sectionRef} className="team-scroll-section">
            <div className={`team-sticky-stage ${finalState ? 'is-final' : ''}`} style={{ '--member-progress': memberProgress }}>
                <TeamParticles />
                <div className="team-section__grid" aria-hidden="true" />
                <div className="team-stage__inner">
                    <header className="team-header team-stage__header">
                        <div>
                            <p className="team-kicker"><span /> The crew behind the lift-off</p>
                            <h2 className="font-anton team-title">CORE TEAM</h2>
                        </div>
                        <div className="team-stage__counter"><strong>{String(finalState ? 8 : activeIndex + 1).padStart(2, '0')}</strong><span>/ 08<br />members</span></div>
                    </header>
                    <div className="team-story">
                        <div className="team-feature">
                            <div className="team-feature__eyebrow"><span /> Core member {String(activeIndex + 1).padStart(2, '0')}</div>
                            <div className="team-feature__visual">
                                <div className="team-feature__scanline" />
                                <div className="team-feature__image-frame"><img key={currentMember.image} src={currentMember.image} alt={`${currentMember.name}, ${currentMember.role}`} className="team-feature__image" /></div>
                                <span className="team-feature__corner team-feature__corner--tl" /><span className="team-feature__corner team-feature__corner--br" />
                            </div>
                            <div className="team-feature__copy"><p className="team-feature__role">{currentMember.role}</p><h3>{currentMember.name}</h3><p className="team-feature__hint">Scroll to map the flight crew</p></div>
                        </div>
                        <div className="team-wall-wrap">
                            <div className="team-wall__label"><span /> Crew manifest <span className="team-wall__label-line" /></div>
                            <div className="team-wall">{coreTeam.map((member, index) => <MemberCard key={member.name} member={member} index={index} filled={index <= activeIndex && (index < activeIndex || memberProgress > 0.78)} finalState={finalState} />)}</div>
                            <p className="team-wall__note">{finalState ? 'Eight minds / one runway' : 'Each scroll reveals another mind behind the mission'}</p>
                        </div>
                    </div>
                </div>
                <div className="team-scroll-cue"><span className="team-scroll-cue__line" /> Scroll to explore <span className="team-scroll-cue__count">{String(Math.min(8, activeIndex + 1)).padStart(2, '0')} / 08</span></div>
            </div>
        </section>
    );
}
