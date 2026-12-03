import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export function usePosts(limit) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    let q = supabase.from('posts').select('slug,title,excerpt,published_at').eq('status', 'published').order('published_at', { ascending: false })
    if (limit) q = q.limit(limit)
    q.then(({ data }) => { setPosts(data || []); setLoading(false) })
  }, [limit])
  return { posts, loading }
}
