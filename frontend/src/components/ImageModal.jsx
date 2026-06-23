export default function ImageModal({ imageUrl, onClose }) {
    if (!imageUrl) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
        >
            <img src={imageUrl} className="max-h-full max-w-full rounded shadow-lg" alt="full preview" />
        </div>
    );
}
