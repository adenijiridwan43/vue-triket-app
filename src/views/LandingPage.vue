<template>
  <div class="overflow-x-hidden">
    <!-- Hero Section with Wave -->
    <section class="relative bg-linear-to-br from-blue-600 via-blue-700 to-blue-800 pt-20 pb-32 lg:pt-28 lg:pb-40">
      <!-- Decorative Circles -->
      <div class="absolute top-20 right-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
      <div class="absolute bottom-32 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
      
      <Container class="relative z-10">
        <div class="text-center max-w-4xl mx-auto">
          <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            The Effortless Way to Manage Your Customer Support
          </h1>
          <p class="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed">
            Triket is a simple, yet powerful ticket management system that helps you provide outstanding customer service.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink to="/auth/signup">
              <BaseButton size="lg" variant="secondary" class="w-full sm:w-auto">
                Get Started
                <ArrowRight :size="20" />
              </BaseButton>
            </RouterLink>
            <RouterLink to="/auth/login">
              <BaseButton size="lg" variant="ghost" class="w-full sm:w-auto border-2 border-white/30 hover:bg-white/10">
                Login
              </BaseButton>
            </RouterLink>
          </div>
        </div>
      </Container>

      <!-- Wave SVG -->
      <div class="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          class="relative block w-full h-24 md:h-32"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            fill="#000000"
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
        </svg>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20 lg:py-32 bg-black">
      <Container>
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything you need, nothing you don't.
          </h2>
          <p class="text-xl text-gray-400 max-w-2xl mx-auto">
            Triket is packed with features to help you streamline your customer support, without the clutter of enterprise software.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="bg-gray-900 border-2 border-gray-800 rounded-2xl p-8 hover:border-blue-600 transition-all duration-300 hover:-translate-y-2 shadow-xl hover:shadow-blue-500/20"
          >
            <div class="w-16 h-16 bg-linear-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
              <component :is="feature.icon" :size="32" class="text-white" :stroke-width="2" />
            </div>
            <h3 class="text-2xl font-bold text-white mb-3">{{ feature.title }}</h3>
            <p class="text-gray-400 leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </Container>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="py-20 lg:py-32 bg-gray-950">
      <Container>
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-4">
            Loved by teams worldwide
          </h2>
          <p class="text-xl text-gray-400 max-w-2xl mx-auto">
            See what our customers have to say about their experience with Triket.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(testimonial, index) in testimonials"
            :key="index"
            class="bg-gray-900 border-2 border-gray-800 rounded-2xl p-8 hover:border-gray-700 transition-all duration-300 hover:-translate-y-1 shadow-xl"
          >
            <Quote :size="32" class="text-blue-500 mb-4" />
            <p class="text-gray-300 mb-6 leading-relaxed italic">
              "{{ testimonial.quote }}"
            </p>
            <div class="flex items-center gap-4">
              <div class="text-4xl">{{ testimonial.avatar }}</div>
              <div>
                <p class="font-semibold text-white">{{ testimonial.name }}</p>
                <p class="text-sm text-gray-500">{{ testimonial.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>

    <!-- CTA Section -->
    <section class="py-20 lg:py-32 bg-linear-to-br from-blue-600 via-blue-700 to-blue-800">
      <Container>
        <div class="text-center max-w-3xl mx-auto">
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to get started?
          </h2>
          <p class="text-xl text-blue-100 mb-10">
            Join thousands of teams who trust Triket to manage their customer support.
          </p>
          <RouterLink to="/auth/signup">
            <BaseButton size="lg" variant="secondary">
              Start Free Trial
              <ArrowRight :size="20" />
            </BaseButton>
          </RouterLink>
        </div>
      </Container>
    </section>
  </div>
</template>

<script setup>
import { 
  ArrowRight, 
  Zap,
  Users, 
  BarChart3,
  Quote
} from 'lucide-vue-next'
import Container from '@/components/layout/Container.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const features = [
  {
    icon: Zap,
    title: 'Easy Ticket Creation',
    description: 'Create, assign, and track tickets with ease. Our intuitive interface makes it simple to manage your support requests.',
  },
  {
    icon: Users,
    title: 'Real-Time Collaboration',
    description: 'Work together with your team in real-time. Add notes, mention colleagues, and see updates as they happen.',
  },
  {
    icon: BarChart3,
    title: 'Powerful Reporting',
    description: 'Gain valuable insights into your support performance. Our reporting tools help you track metrics and identify areas for improvement.',
  },
]

const testimonials = [
  {
    name: 'Sarah L.',
    role: 'Marketing Manager',
    avatar: '👩‍💼',
    quote: 'Triket has revolutionized our customer support. It\'s so easy to use and has saved us countless hours of work.',
  },
  {
    name: 'Michael B.',
    role: 'Lead Developer',
    avatar: '👨‍💻',
    quote: 'I love the real-time collaboration features. It\'s so much easier to work with my team on complex tickets.',
  },
  {
    name: 'Jessica T.',
    role: 'Support Specialist',
    avatar: '👩‍🎓',
    quote: 'The reporting tools are a game-changer. I can finally see how my team is performing and where we can improve.',
  },
]
</script>