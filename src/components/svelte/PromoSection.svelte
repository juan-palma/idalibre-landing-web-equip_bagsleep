<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  let email = $state('');
  let sectionRef: HTMLElement;
  let titleRef: HTMLElement;
  let cardsRef: HTMLElement;
  let ctaRef: HTMLElement;

  function handleSubmit(e: Event) {
    e.preventDefault();
    if (email) {
      alert('¡Gracias! Te contactaremos en menos de 24 horas para agendar tu consultoría gratuita.');
      email = '';
    }
  }

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(titleRef,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: titleRef,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    const promoCards = cardsRef?.querySelectorAll('.promo-card');
    if (promoCards && promoCards.length > 0) {
      gsap.fromTo(promoCards,
        { opacity: 0, y: 50, rotateX: -15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsRef,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    gsap.fromTo(ctaRef,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ctaRef,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    const discountGlow = sectionRef?.querySelector('.discount-glow');
    if (discountGlow) {
      gsap.to(discountGlow, {
        boxShadow: '0 0 40px rgba(0, 212, 255, 0.6), 0 0 80px rgba(0, 212, 255, 0.3)',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }

    const freePulse = sectionRef?.querySelector('.free-pulse');
    if (freePulse) {
      gsap.to(freePulse, {
        scale: 1.02,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }
  });
</script>

<section
  bind:this={sectionRef}
  id="promo"
  class="relative w-full min-h-screen bg-void-black py-20 md:py-32 overflow-hidden"
>
  <div class="absolute inset-0">
    <div class="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-blue/5"></div>
    <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl animate-pulse"></div>
    <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
  </div>

  <div 
    class="absolute inset-0 opacity-10"
    style="background-image: linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px); background-size: 50px 50px;"
  ></div>

  <div class="relative z-10 w-full px-6 md:px-12 lg:px-20">
    <h2
      bind:this={titleRef}
      class="text-4xl md:text-6xl lg:text-7xl font-bold text-center text-white mb-12 md:mb-16"
    >
      Vamos a hacerlo aún más interesante
    </h2>

    <div
      bind:this={cardsRef}
      class="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16"
    >
      <div class="promo-card relative group">
        <div class="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-blue rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
        <div class="relative h-full p-8 md:p-10 bg-void-dark border border-neon-cyan/30 rounded-2xl overflow-hidden">
          <div class="absolute top-0 right-0 w-40 h-40 bg-neon-cyan/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div class="relative z-10">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-14 h-14 bg-neon-cyan/20 rounded-xl flex items-center justify-center">
                <svg class="w-7 h-7 text-neon-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/></svg>
              </div>
              <div class="free-pulse">
                <span class="text-3xl md:text-4xl font-black text-neon-cyan tracking-tight">
                  Gratis
                </span>
              </div>
            </div>

            <h3 class="text-2xl md:text-3xl font-bold text-white mb-4">
              Consultoría de 1-2 horas
            </h3>

            <p class="text-gray-400 text-lg leading-relaxed mb-6">
              Agenda una sesión donde despejas dudas y recibes una explicaion de como funciona la maquinaria de la web, empatamos tus objetivos 
              y te explicamos qué tecnología se adapta mejor a tus necesidades. 
              <span class="text-white font-semibold"> Sin compromiso y sin costo.</span>
            </p>

            <div class="flex items-center gap-2 text-neon-cyan">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              <a href="https://wa.me/5215517327594?text=Hola, me interesa agendar mi día ideal" target="_blank" rel="noopener noreferrer" class="font-mono text-sm hover:underline">
                Agenda tu día ideal
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="promo-card relative group">
        <div class="absolute -inset-1 bg-gradient-to-r from-neon-blue to-soft-blue rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
        <div class="relative h-full p-8 md:p-10 bg-void-dark border border-neon-blue/30 rounded-2xl overflow-hidden">
          <div class="absolute top-0 right-0 w-40 h-40 bg-neon-blue/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div class="relative z-10">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-14 h-14 bg-neon-blue/20 rounded-xl flex items-center justify-center">
                <svg class="w-7 h-7 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"/></svg>
              </div>
              <div class="discount-glow px-4 py-2 bg-neon-cyan rounded-lg">
                <span class="text-3xl md:text-4xl font-black text-void-black tracking-tight">
                  -15%
                </span>
              </div>
            </div>

            <h3 class="text-2xl md:text-3xl font-bold text-white mb-4">
              Descuento para tu proyecto
            </h3>

            <p class="text-gray-400 text-lg leading-relaxed mb-6">
              Obten el descuento al agendar tu consultoría gratuita, 
              o al iniciar tu proyecto de inmediato contactandonos desde este sitio web.
              <span class="text-white font-semibold">15% de descuento</span> en el total de tu proyecto.
            </p>

            <div class="flex items-center gap-2 text-neon-blue">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span class="font-mono text-sm">Oferta exclusiva de este sitio web.</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-3xl mx-auto text-center mb-12">
      <p class="text-xl md:text-2xl text-gray-300 leading-relaxed">
        Imagina tener claridad total sobre tu proyecto digital, 
        saber exactamente qué necesitas y cuánto cuesta,{' '}
        <span class="text-white font-semibold">
          antes de invertir un solo peso
        </span>.
      </p>
    </div>

    <div bind:this={ctaRef} class="max-w-xl mx-auto">
      <div class="relative p-8 md:p-10 bg-gradient-to-br from-void-dark to-void-black border-2 border-neon-cyan/50 rounded-2xl">
        <div class="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-neon-cyan text-void-black font-bold text-sm uppercase tracking-wider rounded-full">
          Agenda ahora
        </div>

        <form onsubmit={handleSubmit} class="space-y-4">
          <div>
            <label class="block text-gray-400 text-sm mb-2 text-center">
              Ingresa tu email y te contactamos en menos de 24 horas
            </label>
            <div class="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                bind:value={email}
                placeholder="tu@email.com"
                class="flex-1 px-5 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 transition-all"
                required
              />
              <button
                type="submit"
                class="group px-8 py-4 bg-neon-cyan text-void-black font-bold text-lg rounded-xl hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2"
              >
                AGENDAR
                <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </div>
        </form>

        <p class="text-center text-gray-500 text-sm mt-4">
          También puedes escribirnos directo a{' '}
          <a href="mailto:hola@idalibre.com" class="text-neon-cyan hover:underline">
            hola@idalibre.com
          </a>
        </p>
      </div>
    </div>

    <div class="mt-12 flex flex-wrap justify-center gap-6 text-gray-500 text-sm">
      <span class="flex items-center gap-2">
        <svg class="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        Sin compromiso
      </span>
      <span class="flex items-center gap-2">
        <svg class="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        Respuesta en 24h
      </span>
      <span class="flex items-center gap-2">
        <svg class="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        100% Gratis
      </span>
    </div>
  </div>
</section>
