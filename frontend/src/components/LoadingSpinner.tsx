interface LoadingspinnerProps {
    message: string;
}

function LoadingSpinner({ message }: LoadingspinnerProps) {
    return (
        <div className="loading-message" role="status">
            <span className="spinner" aria-hidden="true"></span>
            <p>{message}</p>
        </div>
    );
}

export default LoadingSpinner;