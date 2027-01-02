import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function AdminDashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/admin/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, email')
    .eq('id', user.id)
    .single()

  if (!profile || profile.role !== 'admin') redirect('/admin/login')

  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order')

  return (
    <div className="min-h-screen bg-[#050505] p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Admin Dashboard</h1>
        <p className="text-[#8a8a8a] mb-8">Signed in as {profile.email}</p>

        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Projects ({projects?.length ?? 0})</h2>
          <div className="space-y-2">
            {projects?.map((p) => (
              <div key={p.id} className="p-4 bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg flex justify-between">
                <span className="text-white">{p.title}</span>
                <span className="text-[#5a5a5a] text-sm">{p.slug}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}