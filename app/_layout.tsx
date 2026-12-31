import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { Stack, router, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  const pathname = usePathname();
  const seeded = useRef(false);
  useEffect(() => {
    // Deep link / shared link landing on a subpage (e.g. /calendar) has no
    // in-app history, so browser back-swipe has nowhere to go. Seed history
    // with home underneath the subpage: replace with '/', then push the
    // subpage back on top. Back-swipe then returns to home.
    if (seeded.current || Platform.OS !== 'web') return;
    seeded.current = true;
    const initial = pathname || '/';
    if (initial === '/') return;
    const t = setTimeout(() => {
      router.replace('/');
      setTimeout(() => router.push(initial as any), 60);
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#FFF9EF' } }} /></>;
}
