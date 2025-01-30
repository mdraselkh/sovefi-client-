export default function LoadingSpinner() {
    return (
        <div className="flex h-full items-center justify-center bg-transparent">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
        </div>
    );
}
