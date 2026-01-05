<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

if (auth.user) router.replace('/dashboard')
else router.replace('/login')
</script>
