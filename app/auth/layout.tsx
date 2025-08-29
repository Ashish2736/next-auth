

export default function AuthLayout({children}:{children:React.ReactNode}){
    return <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_#38bdf8,_#2563eb)]">
     {children}
    </div>
}