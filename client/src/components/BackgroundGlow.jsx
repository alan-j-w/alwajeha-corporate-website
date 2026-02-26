export default function BackgroundGlow() {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-brand-light opacity-20 blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-brand opacity-10 blur-[120px]" />
            <div className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-brand-light opacity-20 blur-[100px]" />
        </div>
    );
}
