"use client"

import { useParams } from "next/navigation"
import { useEffect } from "react"
import { ProfileView } from "@/components/demo/profile-view"
import { DeepBrowseWall, useDeepBrowse } from "@/components/demo/shell"
import { Empty } from "@/components/demo/ui"
import { personBy } from "@/lib/demo/data"

export default function PerfilPublico() {
  const { handle } = useParams<{ handle: string }>()
  const p = personBy(handle)
  const { blocked, count } = useDeepBrowse()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (p) count() }, [handle])
  if (!p) return <Empty icon="UserX" title="Este perfil no existe." />
  if (blocked) return <DeepBrowseWall />
  return <ProfileView p={p} />
}
