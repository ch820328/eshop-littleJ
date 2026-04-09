import { db } from "@/lib/db"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { User, Shield, ShieldAlert, Trash2, UserCog } from "lucide-react"
import { updateUserRole, deleteUser } from "@/app/actions/user"

export default async function AdminUsersPage() {
    const session = await auth()
    
    if (session?.user?.role !== "ADMIN") {
        redirect("/login")
    }

    const users = await db.user.findMany({
        orderBy: { createdAt: "desc" }
    })

    return (
        <div className="space-y-12 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">User Management</h1>
                    <p className="text-slate-500 font-medium">Manage administrative access and member accounts.</p>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 bg-amber-100 rounded-full text-amber-700 text-sm font-black uppercase tracking-widest">
                    <UserCog className="w-4 h-4" />
                    {users.length} Total Users
                </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest">User</th>
                                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest">Role</th>
                                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest">Joined</th>
                                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 font-black text-lg">
                                                {user.name?.[0] || user.email?.[0] || "?"}
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-900">{user.name || "Anonymous"}</p>
                                                <p className="text-xs font-bold text-slate-400">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest ${
                                            user.role === "ADMIN" 
                                            ? "bg-rose-100 text-rose-600 shadow-sm shadow-rose-200/20" 
                                            : "bg-emerald-100 text-emerald-600"
                                        }`}>
                                            {user.role === "ADMIN" ? <ShieldAlert className="w-3 h-3" /> : <User className="w-3 h-3" />}
                                            {user.role}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-sm font-bold text-slate-500">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center justify-end gap-2">
                                            <form action={async () => {
                                                "use server"
                                                await updateUserRole(user.id, user.role === "ADMIN" ? "USER" : "ADMIN")
                                            }}>
                                                <button className="p-3 rounded-xl bg-slate-100 text-slate-500 hover:bg-amber-400 hover:text-white transition-all shadow-sm">
                                                    <Shield className="w-5 h-5" />
                                                </button>
                                            </form>
                                            <form action={async () => {
                                                "use server"
                                                await deleteUser(user.id)
                                            }}>
                                                <button className="p-3 rounded-xl bg-slate-100 text-slate-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {/* Admin Note */}
            <div className="p-8 rounded-[2rem] bg-indigo-50 border border-indigo-100 flex items-start gap-6">
                <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center text-indigo-500 shadow-sm">
                    <Shield className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                    <p className="font-black text-indigo-900">Security Note</p>
                    <p className="text-sm font-medium text-indigo-900/60 leading-relaxed">
                        Administrators have full access to the store settings, product management, and order details. 
                        Ensure all designated admins are trusted team members.
                    </p>
                </div>
            </div>
        </div>
    )
}
