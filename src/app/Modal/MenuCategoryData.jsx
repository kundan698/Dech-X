import { HiOutlineChevronRight } from "react-icons/hi";

export const MenuData = [
    { id: 'tab1', data: 'All' },
    { id: 'tab2', data: 'sale' },
    { id: 'tab3', data: 'trending' },
    { id: 'tab4', data: 'plus size' },
    { id: 'tab5', data: 'top' },
    { id: 'tab6', data: 'bottom' },
    { id: 'tab7', data: 'luxe' },
    { id: 'tab8', data: 'accessories' },

]

const Menu_Items = [
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' }, { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
    { labels: 'New', img: 'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/New_arrival_28525.jpg?v=1748431541&quality=80' },
]

export const MenuTabData = {
    tab1: (
        <>
           <div className="space-y-3 px-3">
  {Menu_Items.map((items, index) => {
    return (
      <div
        key={index}
        className="
          group flex justify-between items-center
          bg-white rounded-2xl p-3
          shadow-sm border border-gray-100
          cursor-pointer
          hover:shadow-xl hover:bg-gray-50
          transition-all duration-300
          hover:scale-[1.02]
        "
      >
        {/* Left Side */}
        <div className="flex gap-4 items-center">
          <div className="overflow-hidden rounded-xl bg-gray-100 p-1">
            <img
              src={items.img}
              alt={items.name}
              className="
                h-[75px] w-[75px] object-cover
                transition-transform duration-500
                group-hover:scale-110
              "
            />
          </div>

          <div>
            <h5 className="text-[18px] font-bold uppercase text-gray-800">
              {items.name || "New"}
            </h5>
            <p className="text-[12px] text-gray-500">
              Explore latest collection
            </p>
          </div>
        </div>

        {/* Right Arrow */}
        <div
          className="
            bg-gray-100 p-2 rounded-full
            transition-all duration-300
            group-hover:bg-black
          "
        >
          <p
            className="
              text-[20px] text-gray-500
              group-hover:text-white
              group-hover:translate-x-1
              transition-all duration-300
            "
          />
        </div>
      </div>
    )
  })}
</div>
        </>
    )
}