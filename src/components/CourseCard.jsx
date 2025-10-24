export default function CourseCard({ image, title, rating, review, price }) {
    return (
        <div className="min-w-[250px] w-[250px] bg-white rounded-xl shadow hover:shadow-md transition p-4 flex flex-col justify-between h-[370px]">
        <img src={image} alt={title} className="rounded-xl mb-4 w-full h-40 object-cover" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2 line-clamp-2 h-[48px]">{title}</h3>
          <div className="flex items-center gap-1 text-yellow-500 mb-2">
            {Array(4).fill().map((_, i) => <span key={i}>★</span>)}
            <span className="text-gray-600 text-sm ml-1">({review})</span>
          </div>
        </div>
        <div className="text-green-600 font-semibold">
          ${price}<span className="text-sm font-normal"> / course</span>
        </div>
      </div>
    );
  }