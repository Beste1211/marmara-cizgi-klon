<script setup lang="ts">
// ORGANISM: hesap alanı yan menüsü (account layout'unda). Mobilde yatay kaydırılan sekmelere dönüşür.
import type { IconName } from '~/types'

const auth = useAuthStore()
const { logout } = useAuth()

const LINKS: { label: string; to: string; icon: IconName }[] = [
  { label: 'Profilim', to: '/hesabim/profil', icon: 'user' },
  { label: 'Siparişlerim', to: '/hesabim/siparislerim', icon: 'package' },
  { label: 'Adreslerim', to: '/hesabim/adreslerim', icon: 'map-pin' },
  { label: 'Favorilerim', to: '/hesabim/favorilerim', icon: 'heart' },
  { label: 'Yorumlarım', to: '/hesabim/yorumlarim', icon: 'star' },
]
</script>

<template>
  <aside class="account-nav" aria-label="Hesap menüsü">
    <p class="account-nav__hello">
      Merhaba,<br /><strong>{{ auth.displayName || 'Değerli Üyemiz' }}</strong>
    </p>
    <nav>
      <ul class="account-nav__list">
        <li v-for="l in LINKS" :key="l.to">
          <NuxtLink :to="l.to" class="account-nav__link" active-class="is-active">
            <BaseIcon :name="l.icon" :size="18" /> {{ l.label }}
          </NuxtLink>
        </li>
        <li>
          <button type="button" class="account-nav__link account-nav__logout" @click="logout">
            <BaseIcon name="logout" :size="18" /> Çıkış Yap
          </button>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<style scoped>
.account-nav { border: 1px solid var(--c-border); border-radius: var(--radius-md); padding: var(--space-4); }
.account-nav__hello { margin: 0 0 var(--space-4); font-size: var(--fs-sm); color: var(--c-muted); }
.account-nav__hello strong { color: var(--c-text); font-size: var(--fs-md); }
.account-nav__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
.account-nav__link {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 10px var(--space-3);
  border: none;
  border-radius: var(--radius-md);
  background: none;
  font: inherit;
  font-size: var(--fs-sm);
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.account-nav__link:hover { background: var(--c-bg-soft); }
.account-nav__link.is-active { background: var(--c-black); color: #fff; }
.account-nav__logout { color: var(--c-danger); }
@media (max-width: 1023px) {
  .account-nav { padding: var(--space-2); border: none; border-bottom: 1px solid var(--c-border); border-radius: 0; }
  .account-nav__hello { display: none; }
  .account-nav__list { flex-direction: row; overflow-x: auto; scrollbar-width: none; }
  .account-nav__link { white-space: nowrap; }
}
</style>
