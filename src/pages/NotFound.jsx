import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="text-center max-w-md">
        <p className="text-sm font-semibold text-gray-400">404 ERROR</p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900">
          Trang không tồn tại
        </h1>

        <p className="mt-4 text-gray-500">
          Trang bạn đang tìm kiếm có thể đã bị xóa hoặc không còn khả dụng.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition"
          >
            Quay về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
