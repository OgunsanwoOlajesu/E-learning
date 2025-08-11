import { ref, onMounted } from "vue";

export function useSiteContent() {
  const content = ref(null);
  const loading = ref(true);
  const error = ref(null);

  onMounted(async () => {
    try {
      const res = await fetch("/db.json");
      if (!res.ok) throw new Error("Failed to load site content");
      const data = await res.json();
      content.value = data;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  });

  return { content, loading, error };
}
