export default function GalleryPage() {
    return (
        <div>
            <title>Gallery | Emondora's Blog</title>
            <meta name="description" content="Documenting the Internet!" />
            <h2 className="text-xl tracking-tight">这里是 Gallery</h2>
            <p className="my-4">还没想好要写什么，先鸽着 (</p>
            <p className="my-4">摸鱼！</p>
        </div>
    );
}

export const getConfig = async () => {
    return {
        render: 'static',
    } as const;
};
