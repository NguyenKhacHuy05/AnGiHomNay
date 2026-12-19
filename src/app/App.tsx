import { useState } from "react"
import { AdminPage, AuthPage, ProfilePage, ReportForm } from "./management"
import {
  createBrowserRouter,
  RouterProvider,
  Link,
  NavLink,
  useNavigate,
  useParams,
  useLocation,
} from "react-router"
import {
  Search,
  MapPin,
  Bell,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  Star,
  Bookmark,
  Utensils,
  Soup,
  Beef,
  Fish,
  Coffee,
  CakeSlice,
  Sparkles,
  SlidersHorizontal,
  Heart,
  Home,
  Compass,
  X,
  Leaf,
  Clock,
  ArrowLeft,
  Check,
  Menu,
} from "lucide-react"

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const dishes = [
  {
    name: "Bún bò Huế",
    category: "Món Việt",
    image: "photo-1631709497146-a239ef373cf1",
    rating: "4.9",
    reviews: 286,
    price: 55000,
    desc: "Đậm đà vị Huế, thơm nồng sả và chút cay dịu.",
    tag: "Bán chạy",
  },
  {
    name: "Cơm tấm sườn nướng",
    category: "Món Việt",
    image: "photo-1701480254009-53c2bf8a82ee",
    rating: "4.8",
    reviews: 192,
    price: 65000,
    desc: "Sườn nướng thơm lừng, cơm tấm dẻo và nước mắm nhà làm.",
    tag: "Được yêu thích",
  },
  {
    name: "Phở bò tái",
    category: "Món Việt",
    image: "photo-1582878826629-29b7ad1cdc43",
    rating: "4.9",
    reviews: 324,
    price: 60000,
    desc: "Nước dùng thanh ngọt, thịt bò mềm và rau thơm tươi.",
    tag: "Lựa chọn của biên tập",
  },
  {
    name: "Sushi cá hồi",
    category: "Món Nhật",
    image: "photo-1579871494447-9811cf80d66c",
    rating: "4.8",
    reviews: 156,
    price: 120000,
    desc: "Cá hồi tươi béo, kết hợp cùng cơm Nhật dẻo mềm.",
    tag: "",
  },
  {
    name: "Bò Wagyu nướng",
    category: "Món Âu",
    image: "photo-1546833999-b9f581a1996d",
    rating: "4.9",
    reviews: 98,
    price: 350000,
    desc: "Thịt bò nướng vừa chín, vị ngọt tự nhiên đầy tinh tế.",
    tag: "",
  },
  {
    name: "Mì Ý sốt bò bằm",
    category: "Món Âu",
    image: "photo-1551892374-ecf8754cf8b0",
    rating: "4.7",
    reviews: 142,
    price: 95000,
    desc: "Sốt cà chua nấu chậm, bò bằm và hương thảo mộc.",
    tag: "",
  },
]
const categories = [
  { name: "Món Việt", icon: Soup },
  { name: "Món Âu", icon: Beef },
  { name: "Món Hàn", icon: Utensils },
  { name: "Món Nhật", icon: Fish },
  { name: "Đồ uống", icon: Coffee },
  { name: "Tráng miệng", icon: CakeSlice },
]
const restaurants = [
  {
    name: "Bún chả Hương Liên",
    image: "photo-1508424757105-b6d5ad9329d0",
    type: "Ẩm thực Việt",
    location: "Hai Bà Trưng, Hà Nội",
    desc: "Hương vị Hà Nội, lưu giữ qua từng bữa ăn.",
    rating: "4.8",
    reviews: 428,
  },
  {
    name: "Nhà hàng Cố Ba",
    image: "photo-1414235077428-338989a2e8c0",
    type: "Ẩm thực truyền thống",
    location: "Vĩnh Ninh, Huế",
    desc: "Một chút thân quen, một chút hương vị quê nhà.",
    rating: "4.9",
    reviews: 312,
  },
  {
    name: "Sushi Masa",
    image: "photo-1514933651103-005eec06c04b",
    type: "Ẩm thực Nhật",
    location: "Phú Hội, Huế",
    desc: "Tinh tế trong từng lát cắt, trọn vẹn vị tươi ngon.",
    rating: "4.7",
    reviews: 256,
  },
]
const money = (value: number) => value.toLocaleString("vi-VN") + "đ"
function Rating({ rating, reviews }: { rating: string; reviews?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs">
      <Star size={12} fill="#b08c44" stroke="#b08c44" />
      <b>{rating}</b>
      {reviews && (
        <span className="text-muted-foreground">({reviews} đánh giá)</span>
      )}
    </span>
  )
}
function Save({ name }: { name: string }) {
  const [saved, setSaved] = useState(
    () => localStorage.getItem(name) === "true",
  )
  return (
    <button
      aria-label={saved ? "Bỏ lưu món ăn" : "Lưu món ăn"}
      onClick={(event) => {
        event.preventDefault()
        setSaved(!saved)
        localStorage.setItem(name, String(!saved))
      }}
      className={`grid size-8 place-items-center rounded-full border border-white/60 bg-card/95 transition hover:bg-secondary ${
        saved ? "text-primary" : "text-foreground"
      }`}
    >
      <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
    </button>
  )
}
function SearchBar({ hero = false }: { hero?: boolean }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        navigate(`/kham-pha?q=${encodeURIComponent(query)}`)
      }}
      className={`flex items-center rounded border border-border bg-card text-foreground ${
        hero ? "p-1.5" : "px-3"
      }`}
    >
      <Search size={17} className="ml-1 shrink-0 text-muted-foreground" />
      <input
        aria-label="Tìm kiếm món ăn"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={
          hero ? "Bạn đang thèm món gì?" : "Tìm món ăn, nhà hàng, địa điểm..."
        }
        className="min-w-0 flex-1 bg-transparent px-3 py-3 text-xs outline-none"
      />
      {hero && (
        <button className="shrink-0 rounded-sm bg-primary px-4 py-3 text-xs font-medium text-white hover:bg-[#702020]">
          Khám phá ngay
        </button>
      )}
    </form>
  )
}
const nav = [
  ["Trang chủ", "/"],
  ["Khám phá", "/kham-pha"],
  ["Nhà hàng", "/nha-hang"],
  ["Món ăn", "/thuc-don"],
  ["Đánh giá", "/danh-gia"],
  ["Gợi ý AI", "/goi-y-ai"],
]
function Header() {
  const [notice, setNotice] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [city, setCity] = useState("Huế")
  return (
    <>
      <header className="relative z-30 border-b border-border bg-card">
        <div className="mx-auto flex max-w-[1320px] items-center gap-7 px-5 py-5 lg:px-10">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 text-primary"
          >
            <Utensils size={27} strokeWidth={1.4} />
            <span className="font-serif text-[27px] font-bold">
              AnGiHomNay<span className="text-base">.</span>
            </span>
          </Link>
          <div className="hidden flex-1 md:block">
            <SearchBar />
          </div>
          <div className="ml-auto flex items-center gap-5">
            <div className="flex items-center gap-1.5 text-xs">
              <MapPin size={16} className="text-primary" />
              <select
                aria-label="Địa điểm"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="max-w-24 bg-transparent"
              >
                <option>Huế</option>
                <option>Hà Nội</option>
                <option>Đà Nẵng</option>
                <option>TP. Hồ Chí Minh</option>
              </select>
            </div>
            <button
              aria-label="Thông báo"
              onClick={() => setNotice(!notice)}
              className="relative hidden sm:block"
            >
              <Bell size={19} />
              <span className="absolute right-0 top-0 size-1.5 rounded-full bg-primary" />
            </button>
            <button
              aria-label="Mở menu"
              onClick={() => setMobile(!mobile)}
              className="md:hidden"
            >
              <Menu size={22} />
            </button>
            <Link to={localStorage.getItem("agh_session") ? "/ho-so" : "/dang-nhap"} className="hidden items-center gap-2 rounded-full border border-border bg-secondary px-3 py-2 text-xs sm:flex">
              <span className="grid size-6 place-items-center rounded-full bg-[#8f2525] text-white">{(() => { try { return JSON.parse(localStorage.getItem("agh_session") || "null")?.name?.slice(0,1) || "T" } catch { return "T" } })()}</span>
              <span>{localStorage.getItem("agh_session") ? "Tài khoản" : "Đăng nhập"}</span>
            </Link>
            {(() => { try { const account=JSON.parse(localStorage.getItem("agh_session") || "null"); return account?.role === "Quản trị viên" ? <Link to="/admin" className="hidden text-xs font-semibold text-primary sm:block">Quản trị</Link> : null } catch { return null } })()}
          </div>
        </div>
        <nav
          className={`${
            mobile ? "flex" : "hidden"
          } mx-auto max-w-[1240px] flex-wrap items-center justify-center gap-7 border-t border-border py-3 md:flex md:gap-10`}
        >
          {nav.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMobile(false)}
              className={({ isActive }) =>
                `flex items-center gap-1.5 text-[12px] transition hover:text-primary ${
                  isActive ? "font-semibold text-primary" : ""
                }`
              }
            >
              {path === "/goi-y-ai" && <Sparkles size={13} />}
              {label}
            </NavLink>
          ))}
          <span className="ml-auto hidden font-serif text-sm italic text-muted-foreground lg:block">
            Hôm nay ăn gì?
          </span>
        </nav>
        {notice && (
          <div className="absolute right-10 top-16 max-w-xs rounded border border-border bg-card p-5 text-sm shadow-lg">
            <b className="font-serif text-lg">Thông báo của bạn</b>
            <p className="mt-2 text-xs leading-6">
              Chào mừng bạn! Khám phá những hương vị mới và lưu món ngon cho bữa
              ăn tiếp theo.
            </p>
            <button
              onClick={() => setNotice(false)}
              className="mt-3 text-xs text-primary"
            >
              Đã hiểu
            </button>
          </div>
        )}
      </header>
    </>
  )
}
function Heading({
  eyebrow,
  title,
  link,
}: {
  eyebrow?: string
  title: string
  link?: string
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-3">
      <div>
        {eyebrow && (
          <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-[28px] font-medium md:text-[31px]">
          {title}
        </h2>
      </div>
      {link && (
        <Link
          to={link}
          className="mb-1 flex shrink-0 items-center gap-2 text-[10px] text-primary"
        >
          Xem tất cả <ArrowRight size={14} />
        </Link>
      )}
    </div>
  )
}
function DishCard({
  dish,
  index,
  reason = false,
}: {
  dish: typeof dishes[number]
  index: number
  reason?: boolean
}) {
  return (
    <article className="group overflow-hidden rounded-sm border border-border bg-card">
      <div className="relative">
        <Link to={`/mon-an/${index}`}>
          <img
            src={photo(dish.image, 650)}
            alt={dish.name}
            className="h-44 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </Link>
        <div className="absolute right-3 top-3">
          <Save name={dish.name} />
        </div>
        {dish.tag && (
          <span className="absolute bottom-3 left-3 rounded-sm bg-card/95 px-2 py-1 text-[8px] text-primary">
            {dish.tag}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="mb-1.5 text-[9px] text-muted-foreground">
          {dish.category}
        </p>
        <Link
          to={`/mon-an/${index}`}
          className="font-serif text-[20px] font-semibold hover:text-primary"
        >
          {dish.name}
        </Link>
        <div className="mt-2">
          <Rating rating={dish.rating} reviews={dish.reviews} />
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <span className="text-xs font-semibold text-primary">
            {money(dish.price)}{" "}
            <span className="text-[9px] font-normal text-muted-foreground">
              / phần
            </span>
          </span>
          <Link to={`/mon-an/${index}`} aria-label={`Xem ${dish.name}`}>
            <ArrowUpRight size={16} className="text-primary" />
          </Link>
        </div>
        {reason && (
          <p className="mt-3 border-t border-border pt-3 text-xs leading-6 text-muted-foreground">
            <Sparkles size={12} className="mr-1 inline text-primary" />
            {dish.desc} Một lựa chọn phù hợp với khẩu vị của bạn.
          </p>
        )}
      </div>
    </article>
  )
}
function RestaurantCard({
  item,
  index,
}: {
  item: typeof restaurants[number]
  index: number
}) {
  return (
    <Link to={`/nha-hang/${index}`} className="group block">
      <div className="relative overflow-hidden rounded-sm">
        <img
          src={photo(item.image, 650)}
          alt={`Không gian ${item.name}`}
          className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute bottom-3 left-3 bg-card/95 px-2 py-1 text-[8px] text-primary">
          {item.type}
        </span>
      </div>
      <h3 className="mb-2 mt-3 font-serif text-xl font-semibold group-hover:text-primary">
        {item.name}
      </h3>
      <Rating rating={item.rating} reviews={item.reviews} />
      <p className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
        <MapPin size={11} />
        {item.location}
      </p>
      <p className="mt-2 text-[10px] leading-5 text-muted-foreground">
        {item.desc}
      </p>
    </Link>
  )
}
function Reviews() {
  return (
    <div className="space-y-5">
      {[
        {
          name: "Minh Anh",
          initials: "MA",
          text: "Bún bò đậm đà, nước dùng thơm sả. Một địa chỉ nhất định phải thử ở Huế!",
          time: "2 giờ trước",
          color: "bg-[#dedccc]",
        },
        {
          name: "Quang Huy",
          initials: "QH",
          text: "Không gian ấm cúng, món ăn ngon và nhân viên rất dễ thương.",
          time: "5 giờ trước",
          color: "bg-[#e8d8c9]",
        },
      ].map((review) => (
        <div key={review.name} className="border-b border-border pb-5">
          <div className="flex items-center gap-2.5">
            <div
              className={`grid size-8 place-items-center rounded-full font-serif text-xs ${review.color}`}
            >
              {review.initials}
            </div>
            <div>
              <p className="text-[10px] font-semibold">{review.name}</p>
              <div className="mt-1 flex gap-0.5">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={9} fill="#b08c44" stroke="#b08c44" />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-[10px] leading-[1.9] text-muted-foreground">
            “{review.text}”
          </p>
          <p className="mt-2 text-[9px] text-muted-foreground">{review.time}</p>
        </div>
      ))}
    </div>
  )
}
function Sidebar() {
  return (
    <aside className="hidden border-l border-border pl-7 lg:block">
      <p className="mb-1 text-[9px] uppercase tracking-[0.18em] text-primary">
        Dành riêng cho bạn
      </p>
      <h2 className="mb-5 font-serif text-2xl">Gợi ý cho bạn</h2>
      <div className="space-y-5">
        {[dishes[2], dishes[1], dishes[3]].map((dish) => (
          <Link
            key={dish.name}
            to={`/mon-an/${dishes.indexOf(dish)}`}
            className="flex gap-3"
          >
            <img
              alt={dish.name}
              src={photo(dish.image, 200)}
              className="size-[66px] rounded-sm object-cover"
            />
            <div className="py-0.5">
              <h3 className="font-serif text-sm font-semibold">{dish.name}</h3>
              <p className="my-1 text-[9px] text-muted-foreground">
                {dish.category}
              </p>
              <Rating rating={dish.rating} />
            </div>
          </Link>
        ))}
      </div>
      <div className="my-7 rounded-sm border border-[#dcc4a7] bg-secondary/60 p-5">
        <Sparkles size={22} className="mb-3 text-primary" />
        <h3 className="font-serif text-xl">Chưa biết ăn gì?</h3>
        <p className="my-3 text-[10px] leading-5 text-muted-foreground">
          Để AI tìm hương vị phù hợp với tâm trạng của bạn.
        </p>
        <Link
          to="/goi-y-ai"
          className="flex items-center gap-2 text-[10px] font-semibold text-primary"
        >
          Thử gợi ý AI <ArrowRight size={13} />
        </Link>
      </div>
      <h2 className="mb-5 font-serif text-[23px]">Đánh giá gần đây</h2>
      <Reviews />
      <div className="mt-7 text-center">
        <Leaf
          size={34}
          className="mx-auto rotate-[-25deg] text-accent"
          strokeWidth={1}
        />
        <p className="mt-3 font-serif text-base italic">Ăn ngon, sống trọn.</p>
        <p className="mt-2 text-[9px] text-muted-foreground">
          Mỗi bữa ăn là một câu chuyện.
        </p>
      </div>
    </aside>
  )
}
function Homepage() {
  return (
    <>
      <section className="relative mx-auto mt-5 max-w-[1240px] overflow-hidden rounded-sm bg-[#28281f] md:mt-7">
        <img
          src={photo("photo-1509072619873-adb3dc289b50", 1600)}
          alt="Bát phở nóng với thịt bò và rau thơm trên bàn gỗ"
          className="absolute inset-0 h-full w-full object-cover object-[center_60%]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#1e211c]/95 via-[#1e211c]/60 to-transparent" />
        <div className="relative max-w-[610px] px-6 py-12 sm:px-12 md:py-16">
          <p className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#e4c99c]">
            <span className="h-px w-7 bg-[#e4c99c]" />
            Một hành trình, ngàn hương vị
          </p>
          <h1 className="font-serif text-[40px] leading-[1.18] text-[#fff9ed] md:text-[53px]">
            Khám phá hương vị
            <br />
            bạn <em className="font-normal text-[#ead4b0]">yêu thích.</em>
          </h1>
          <p className="mb-7 mt-5 text-[11px] leading-6 text-[#eee6d8]">
            Đánh giá thật – Gợi ý chuẩn – Trải nghiệm tuyệt vời.
            <br />
            Tìm món ngon, khám phá quán hay và kể câu chuyện của bạn.
          </p>
          <SearchBar hero />
          <div className="mt-6 flex items-center gap-3 text-[9px] text-[#e8decd]">
            <span className="flex -space-x-2">
              {[
                "photo-1438761681033-6461ffad8d80",
                "photo-1500648767791-00dcc994a43e",
                "photo-1506794778202-cad84cf45f1d",
              ].map((image) => (
                <img
                  key={image}
                  alt="Thành viên cộng đồng"
                  src={photo(image, 80)}
                  className="size-7 rounded-full border-2 border-[#37332b] object-cover"
                />
              ))}
            </span>
            <span>
              <b className="text-white">10.000+</b> người cùng khám phá mỗi ngày
            </span>
          </div>
        </div>
        <div className="absolute bottom-12 right-12 hidden rotate-[-8deg] text-[#fff2d5] lg:block">
          <p className="font-serif text-2xl italic">Món ngon quanh bạn</p>
          <ArrowUpRight
            className="ml-20 mt-2 rotate-[-25deg]"
            size={42}
            strokeWidth={1}
          />
        </div>
        <div className="absolute right-5 top-5 hidden rounded-full border border-[#e6d7b0]/60 p-3 text-center text-[8px] uppercase leading-4 tracking-widest text-[#f2e4c7] sm:block">
          Hương vị
          <br />
          <Utensils size={17} className="mx-auto my-1" strokeWidth={1} />
          Việt Nam
        </div>
      </section>
      <section className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-5 border-b border-border px-5 py-7 md:flex-nowrap md:px-8">
        <div className="hidden w-44 shrink-0 lg:block">
          <p className="text-[9px] uppercase tracking-[0.18em] text-primary">
            Theo khẩu vị của bạn
          </p>
          <h2 className="mt-2 font-serif text-2xl">Hôm nay ăn gì?</h2>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-6 sm:grid-cols-6">
          {categories.map(({ name, icon: Icon }) => (
            <Link
              key={name}
              to={`/kham-pha?loai=${encodeURIComponent(name)}`}
              className="group flex flex-col items-center gap-2.5 text-[11px]"
            >
              <span className="grid size-14 place-items-center rounded-full border border-[#e9dcc4] bg-[#f3e9d8] text-primary transition group-hover:border-primary group-hover:bg-secondary">
                <Icon size={27} strokeWidth={1.2} />
              </span>
              {name}
            </Link>
          ))}
        </div>
      </section>
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-9 lg:grid-cols-[1fr_245px] lg:px-0">
        <main className="min-w-0">
          <section>
            <Heading
              eyebrow="Những địa chỉ đáng ghé"
              title="Nhà hàng nổi bật"
              link="/nha-hang"
            />
            <div className="grid gap-6 sm:grid-cols-3">
              {restaurants.map((item, index) => (
                <RestaurantCard key={item.name} item={item} index={index} />
              ))}
            </div>
          </section>
          <section className="mt-9 border-t border-border pt-8">
            <Heading
              eyebrow="Mỗi món ăn, một câu chuyện"
              title="Món ngon được yêu thích"
              link="/thuc-don"
            />
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {dishes.map((dish, index) => (
                <DishCard key={dish.name} dish={dish} index={index} />
              ))}
            </div>
          </section>
          <div className="mt-8 flex items-center justify-between gap-6 border-y border-border py-6">
            <div>
              <p className="font-serif text-xl">
                Một món ngon. Một câu chuyện hay.
              </p>
              <p className="mt-2 text-[10px] text-muted-foreground">
                Khám phá những hương vị từ cộng đồng yêu ẩm thực.
              </p>
            </div>
            <Link
              to="/danh-gia"
              className="flex items-center gap-2 text-xs text-primary"
            >
              Đọc đánh giá <ArrowRight size={15} />
            </Link>
          </div>
        </main>
        <Sidebar />
      </div>
    </>
  )
}
function MenuPage() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const [category, setCategory] = useState(params.get("loai") || "Tất cả")
  const [query, setQuery] = useState(params.get("q") || "")
  const [sort, setSort] = useState("popular")
  const filtered = dishes
    .map((dish, index) => ({ dish, index }))
    .filter(
      ({ dish }) =>
        (category === "Tất cả" || dish.category === category) &&
        dish.name
          .toLocaleLowerCase("vi")
          .includes(query.toLocaleLowerCase("vi")),
    )
    .sort((first, second) =>
      sort === "price"
        ? first.dish.price - second.dish.price
        : Number(second.dish.rating) - Number(first.dish.rating),
    )
  return (
    <div className="mx-auto flex max-w-[1240px] gap-8 px-5 py-10">
      <aside className="hidden w-44 shrink-0 rounded-sm bg-primary p-6 text-secondary lg:block">
        <Utensils size={30} strokeWidth={1} />
        <p className="my-6 font-serif text-2xl">
          Khám phá
          <br />
          hương vị.
        </p>
        {["Tất cả", ...categories.map((item) => item.name)].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`mb-2 block w-full rounded-sm px-3 py-3 text-left text-xs ${
              category === item
                ? "bg-secondary text-primary"
                : "hover:bg-white/10"
            }`}
          >
            {item}
          </button>
        ))}
        <Leaf
          size={70}
          strokeWidth={0.7}
          className="mx-auto mt-12 opacity-50"
        />
      </aside>
      <main className="min-w-0 flex-1">
        <p className="text-[10px] uppercase tracking-widest text-primary">
          Bộ sưu tập hương vị
        </p>
        <h1 className="mt-3 font-serif text-5xl">
          {location.pathname === "/thuc-don" ? "Thực đơn" : "Khám phá món ăn"}
        </h1>
        <p className="mt-4 font-serif text-lg italic text-muted-foreground">
          Hương vị từ những nguyên liệu tốt nhất
        </p>
        <div className="my-7 flex flex-wrap gap-2">
          {["Tất cả", ...categories.map((item) => item.name)].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-sm border px-4 py-2 text-xs ${
                category === item
                  ? "border-primary bg-primary text-white"
                  : "border-border hover:border-primary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mb-6 flex flex-wrap items-center gap-4 border-y border-border py-4">
          <Search size={17} />
          <input
            aria-label="Lọc món ăn"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            placeholder="Tìm hương vị bạn yêu thích..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <SlidersHorizontal size={16} />
          <select
            aria-label="Sắp xếp"
            className="bg-transparent text-xs"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="popular">Đánh giá cao nhất</option>
            <option value="price">Giá từ thấp đến cao</option>
          </select>
        </div>
        <p className="mb-4 text-xs text-muted-foreground">
          {filtered.length} món ngon dành cho bạn
        </p>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map(({ dish, index }) => (
            <DishCard key={dish.name} dish={dish} index={index} />
          ))}
        </div>
        {!filtered.length && (
          <div className="py-16 text-center">
            <Soup size={40} className="mx-auto text-primary" />
            <p className="mt-4 font-serif text-2xl">
              Chưa tìm thấy món phù hợp
            </p>
            <button
              onClick={() => {
                setCategory("Tất cả")
                setQuery("")
              }}
              className="mt-4 text-sm text-primary"
            >
              Khám phá tất cả món ăn
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
function DishDetail() {
  const { id } = useParams()
  const dish = dishes[Number(id)] || dishes[2]
  const [favorite, setFavorite] = useState(
    () => localStorage.getItem(dish.name) === "true",
  )
  return (
    <main className="mx-auto max-w-[1240px] px-5 py-8">
      <Link
        to="/thuc-don"
        className="mb-7 inline-flex items-center gap-2 text-xs text-primary"
      >
        <ArrowLeft size={14} />
        Trở lại thực đơn
      </Link>
      <div className="grid gap-10 md:grid-cols-2">
        <img
          src={photo(dish.image, 1100)}
          alt={dish.name}
          className="h-[350px] w-full rounded-sm object-cover md:h-[480px]"
        />
        <div className="py-3">
          <p className="text-xs uppercase tracking-widest text-primary">
            {dish.category} · Hương vị được yêu thích
          </p>
          <h1 className="my-5 font-serif text-5xl">{dish.name}</h1>
          <Rating rating={dish.rating} reviews={dish.reviews} />
          <p className="my-6 font-serif text-3xl text-primary">
            {money(dish.price)}{" "}
            <span className="font-sans text-xs text-muted-foreground">
              / phần
            </span>
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            {dish.desc} Từng nguyên liệu được lựa chọn cẩn thận, để mỗi bữa ăn
            đều mang đến một trải nghiệm đáng nhớ.
          </p>
          <div className="my-6 grid grid-cols-2 gap-4 border-y border-border py-5">
            <div>
              <p className="mb-2 text-xs font-semibold">Nguyên liệu</p>
              <p className="text-xs leading-6 text-muted-foreground">
                {dish.category === "Món Việt"
                  ? "Thịt tươi, gạo, rau thơm, gia vị truyền thống"
                  : "Nguyên liệu tươi, gia vị đặc trưng, rau theo mùa"}
              </p>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold">Hương vị</p>
              <p className="text-xs leading-6 text-muted-foreground">
                Thanh ngọt · Đậm đà · Thơm tự nhiên
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setFavorite(!favorite)
              localStorage.setItem(dish.name, String(!favorite))
            }}
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm text-white"
          >
            <Heart size={17} fill={favorite ? "currentColor" : "none"} />
            {favorite ? "Đã thêm vào yêu thích" : "Thêm vào yêu thích"}
          </button>
          <a
            href="#reviews"
            className="ml-5 text-xs text-primary underline underline-offset-4"
          >
            Xem đánh giá
          </a>
          <Link
            to="/nha-hang/1"
            className="mt-7 flex items-center justify-between border border-border bg-card p-4"
          >
            <div>
              <p className="font-serif text-lg">Nhà hàng Cố Ba</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Vĩnh Ninh, Huế · Đang mở cửa
              </p>
            </div>
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
      <section id="reviews" className="mt-12 max-w-2xl scroll-mt-5">
        <Heading title="Thực khách nói gì?" />
        <Reviews />
      </section>
      <section className="mt-10">
        <Heading title="Có thể bạn cũng thích" />
        <div className="grid gap-5 sm:grid-cols-3">
          {dishes
            .filter((item) => item !== dish)
            .slice(0, 3)
            .map((item) => (
              <DishCard
                key={item.name}
                dish={item}
                index={dishes.indexOf(item)}
              />
            ))}
        </div>
      </section>
    </main>
  )
}
function RestaurantsPage() {
  return (
    <main className="mx-auto max-w-[1240px] px-5 py-12">
      <Heading
        eyebrow="Một cuộc hẹn với hương vị"
        title="Những nhà hàng đáng ghé"
      />
      <p className="mb-8 text-sm text-muted-foreground">
        Những không gian đẹp, món ăn ngon và câu chuyện đáng nhớ.
      </p>
      <div className="grid gap-8 sm:grid-cols-3">
        {restaurants.map((item, index) => (
          <RestaurantCard key={item.name} item={item} index={index} />
        ))}
      </div>
    </main>
  )
}
function RestaurantDetail() {
  const { id } = useParams()
  const item = restaurants[Number(id)] || restaurants[1]
  return (
    <main className="mx-auto max-w-[1240px] px-5 py-8">
      <Link
        to="/nha-hang"
        className="mb-5 inline-flex items-center gap-2 text-xs text-primary"
      >
        <ArrowLeft size={15} />
        Tất cả nhà hàng
      </Link>
      <img
        src={photo(item.image, 1400)}
        alt={item.name}
        className="h-72 w-full rounded-sm object-cover md:h-96"
      />
      <div className="my-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-primary">{item.type}</p>
          <h1 className="my-3 font-serif text-4xl">{item.name}</h1>
          <Rating rating={item.rating} reviews={item.reviews} />
        </div>
        <Save name={item.name} />
      </div>
      <div className="grid gap-8 md:grid-cols-[1fr_300px]">
        <div>
          <p className="text-sm leading-7 text-muted-foreground">
            {item.desc} Chúng tôi tin rằng một bữa ăn ngon không chỉ đến từ
            nguyên liệu, mà còn từ sự chân thành trong từng cách chế biến.
          </p>
          <section className="mt-8">
            <Heading title="Món ngon tại nhà hàng" />
            <div className="grid gap-5 sm:grid-cols-2">
              {dishes.slice(0, 2).map((dish, index) => (
                <DishCard key={dish.name} dish={dish} index={index} />
              ))}
            </div>
          </section>
        </div>
        <aside className="h-fit border border-border bg-card p-6">
          <h2 className="mb-5 font-serif text-2xl">Ghé thăm chúng tôi</h2>
          <p className="mb-4 flex gap-2 text-xs">
            <MapPin size={16} />
            {item.location}
          </p>
          <p className="mb-5 flex gap-2 text-xs">
            <Clock size={16} />
            07:00 – 22:00 · Mỗi ngày
          </p>
          <p className="text-xs text-accent">Đang mở cửa · Sẵn sàng đón bạn</p>
          <div className="mt-7">
            <Reviews />
          </div>
        </aside>
      </div>
    </main>
  )
}
function AIPage() {
  const [prompt, setPrompt] = useState("")
  const [submitted, setSubmitted] = useState("")
  const [loading, setLoading] = useState(false)
  const request = () => {
    if (!prompt.trim()) return
    setLoading(true)
    setTimeout(() => {
      setSubmitted(prompt)
      setLoading(false)
    }, 700)
  }
  const choices = submitted.toLowerCase().includes("cay")
    ? [dishes[0], dishes[5], dishes[1]]
    : submitted.toLowerCase().includes("healthy") ||
        submitted.toLowerCase().includes("sức khỏe") ||
        submitted.toLowerCase().includes("ít dầu")
      ? [dishes[2], dishes[3], dishes[0]]
      : [dishes[1], dishes[2], dishes[4]]
  return (
    <main className="mx-auto max-w-[1080px] px-5 py-12">
      <div className="relative border-y border-border py-10 text-center">
        <Leaf
          className="absolute left-5 top-10 hidden rotate-[-25deg] text-accent md:block"
          size={65}
          strokeWidth={0.8}
        />
        <p className="mb-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] text-primary">
          <Sparkles size={16} />
          Người bạn hiểu khẩu vị
        </p>
        <h1 className="font-serif text-4xl md:text-5xl">
          Gợi ý món ăn bằng <em className="text-primary">AI</em>
        </h1>
        <p className="mt-5 text-xs leading-6 text-muted-foreground">
          Chỉ cần bạn mô tả, chúng mình sẽ gợi ý món ngon phù hợp nhất.
        </p>
        <Leaf
          className="absolute bottom-8 right-5 hidden rotate-45 text-accent md:block"
          size={55}
          strokeWidth={0.8}
        />
      </div>
      <div className="mx-auto my-8 max-w-2xl">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            request()
          }}
          className="rounded-sm border border-border bg-card p-5"
        >
          <textarea
            aria-label="Mô tả món ăn mong muốn"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Ví dụ: Món ăn ít dầu, tốt cho sức khỏe..."
            className="h-24 w-full resize-none bg-transparent text-sm leading-7 outline-none"
          />
          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="text-[10px] text-muted-foreground">
              Một chút cảm hứng cho bữa ăn hôm nay.
            </span>
            <button
              disabled={loading || !prompt.trim()}
              className="flex items-center gap-2 rounded-sm bg-primary px-4 py-3 text-xs text-white disabled:opacity-50"
            >
              <Sparkles size={14} />
              {loading ? "Đang tìm món ngon..." : "Gợi ý cho tôi"}
            </button>
          </div>
        </form>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {[
            "Món ăn cho buổi tối",
            "Món ăn cay",
            "Món ăn healthy",
            "Món ăn theo mùa",
          ].map((tag) => (
            <button
              key={tag}
              onClick={() => setPrompt(tag)}
              className={`rounded-sm border px-3 py-2 text-[10px] hover:border-primary ${
                prompt === tag
                  ? "border-primary bg-secondary text-primary"
                  : "border-border"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-[9px] text-muted-foreground">
          Bản trải nghiệm gợi ý theo từ khóa · Không thay thế tư vấn dinh dưỡng
        </p>
      </div>
      <Heading
        eyebrow={
          submitted
            ? `Khẩu vị của bạn: ${submitted}`
            : "Một chút cảm hứng hôm nay"
        }
        title={
          submitted
            ? "Những hương vị dành cho bạn"
            : "Bắt đầu với những món ngon này"
        }
      />
      <div className="grid gap-5 sm:grid-cols-3">
        {(submitted ? choices : dishes.slice(0, 3)).map((dish) => (
          <DishCard
            key={dish.name}
            dish={dish}
            index={dishes.indexOf(dish)}
            reason
          />
        ))}
      </div>
    </main>
  )
}
function ReviewPage() {
  const [text, setText] = useState("")
  const [posted, setPosted] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState("")
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null)
  const [reviews, setReviews] = useState<any[]>(() => { try { return JSON.parse(localStorage.getItem("agh_reviews") || "[]") } catch { return [] } })
  const session = (() => { try { return JSON.parse(localStorage.getItem("agh_session") || "null") } catch { return null } })()
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Heading eyebrow="Câu chuyện từ bàn ăn" title="Đánh giá từ cộng đồng" />
      <Reviews />
      {reviews.map((review) => <article key={review.id} className="my-4 rounded border border-border bg-card p-4"><div className="flex items-center justify-between"><b className="text-sm">{review.name}</b><span className="text-xs text-muted-foreground">{review.status || "Chờ duyệt"}</span></div>{editingId===review.id ? <div className="mt-3"><textarea value={editText} onChange={e=>setEditText(e.target.value)} className="w-full rounded border border-border p-3 text-sm" rows={3}/><div className="mt-2 flex gap-2"><button onClick={()=>{const next=reviews.map(r=>r.id===review.id?{...r,text:editText,status:"Chờ duyệt"}:r);setReviews(next);localStorage.setItem("agh_reviews",JSON.stringify(next));setEditingId(null)}} className="rounded bg-primary px-3 py-2 text-xs text-white">Lưu chỉnh sửa</button><button onClick={()=>setEditingId(null)} className="rounded border px-3 py-2 text-xs">Hủy</button></div></div> : <p className="mt-2 text-sm">{review.text}</p>}<div className="mt-3 flex flex-wrap gap-4"><button onClick={() => { const reports=JSON.parse(localStorage.getItem("agh_reports")||"[]"); reports.unshift({id:Date.now(),target:`Đánh giá của ${review.name}`,reason:"Người dùng báo cáo",email:session?.email||"khach@example.com",status:"Chờ xử lý"}); localStorage.setItem("agh_reports",JSON.stringify(reports)); alert("Đã gửi báo cáo.") }} className="text-xs text-primary">Báo cáo đánh giá</button>{session?.email===review.email && <><button onClick={()=>{setEditingId(review.id);setEditText(review.text)}} className="text-xs text-stone-600">Chỉnh sửa</button><button onClick={()=>setDeleteTarget(review.id)} className="text-xs text-red-700">Xóa</button></>}</div></article>)}
      {deleteTarget!==null && <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"><div className="w-full max-w-sm rounded bg-white p-6 shadow-xl"><h3 className="font-serif text-xl">Xác nhận xóa đánh giá</h3><p className="mt-2 text-sm text-stone-500">Bạn có chắc chắn muốn xóa đánh giá này? Thao tác không thể hoàn tác.</p><div className="mt-5 flex justify-end gap-2"><button onClick={()=>setDeleteTarget(null)} className="rounded border px-4 py-2 text-sm">Hủy</button><button onClick={()=>{const next=reviews.filter(r=>r.id!==deleteTarget);setReviews(next);localStorage.setItem("agh_reviews",JSON.stringify(next));setDeleteTarget(null)}} className="rounded bg-red-700 px-4 py-2 text-sm text-white">Xác nhận xóa</button></div></div></div>}
      <h2 className="mt-8 font-serif text-2xl">Chia sẻ trải nghiệm của bạn</h2>
      {!session && <p className="mt-2 text-sm text-stone-500">Bạn có thể đăng nhập để gắn đánh giá với tài khoản của mình. Bản demo vẫn cho phép gửi đánh giá ẩn danh.</p>}
      <form onSubmit={(event) => { event.preventDefault(); if (text.trim()) { const next=[{id:Date.now(),name:session?.name||"Khách",email:session?.email||"khach@example.com",text,status:"Chờ duyệt"},...reviews]; setReviews(next); localStorage.setItem("agh_reviews",JSON.stringify(next)); setPosted(true); setText("") } }} className="mt-4">
        <textarea required aria-label="Nội dung đánh giá" value={text} onChange={(event) => { setText(event.target.value); setPosted(false) }} className="h-32 w-full rounded-sm border border-border bg-card p-4 text-sm" placeholder="Món ngon nào khiến bạn nhớ mãi?" />
        <button className="mt-3 rounded-sm bg-primary px-5 py-3 text-xs text-white">Đăng đánh giá</button>
      </form>
      {posted && <div className="mt-5 border border-border bg-card p-5"><p className="flex items-center gap-2 text-xs text-accent"><Check size={16}/> Đánh giá đã được gửi và đang chờ kiểm duyệt.</p></div>}
      <div className="mt-10"><ReportForm target="Nội dung / đánh giá trên website" /></div>
    </main>
  )
}
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <footer className="mb-16 border-t border-border bg-[#f0e7d7] px-5 py-8 md:mb-0">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-5">
          <div>
            <Link to="/" className="font-serif text-2xl font-bold text-primary">
              AnGiHomNay.
            </Link>
            <p className="mt-2 text-[10px] text-muted-foreground">
              Hôm nay ăn gì? · Khám phá hương vị, kết nối đam mê.
            </p>
          </div>
          <p className="text-[9px] text-muted-foreground">
            © 2026 AnGiHomNay. Được tạo nên từ tình yêu ẩm thực.
          </p>
        </div>
      </footer>
      <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-border bg-card py-3 md:hidden">
        {[
          { title: "Trang chủ", path: "/", icon: Home },
          { title: "Khám phá", path: "/kham-pha", icon: Compass },
          { title: "Thực đơn", path: "/thuc-don", icon: Soup },
          { title: "Gợi ý AI", path: "/goi-y-ai", icon: Sparkles },
        ].map(({ title, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[9px] ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`
            }
          >
            <Icon size={20} strokeWidth={1.5} />
            {title}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Shell>
        <Homepage />
      </Shell>
    ),
  },
  {
    path: "/kham-pha",
    element: (
      <Shell>
        <MenuPage />
      </Shell>
    ),
  },
  {
    path: "/thuc-don",
    element: (
      <Shell>
        <MenuPage />
      </Shell>
    ),
  },
  {
    path: "/mon-an/:id",
    element: (
      <Shell>
        <DishDetail />
      </Shell>
    ),
  },
  {
    path: "/nha-hang",
    element: (
      <Shell>
        <RestaurantsPage />
      </Shell>
    ),
  },
  {
    path: "/nha-hang/:id",
    element: (
      <Shell>
        <RestaurantDetail />
      </Shell>
    ),
  },
  {
    path: "/goi-y-ai",
    element: (
      <Shell>
        <AIPage />
      </Shell>
    ),
  },
  {
    path: "/danh-gia",
    element: (
      <Shell>
        <ReviewPage />
      </Shell>
    ),
  },
  { path: "/dang-ky", element: <Shell><AuthPage register /></Shell> },
  { path: "/dang-nhap", element: <Shell><AuthPage /></Shell> },
  { path: "/ho-so", element: <Shell><ProfilePage /></Shell> },
  { path: "/admin", element: <AdminPage /> },
  {
    path: "*",
    element: (
      <Shell>
        <Homepage />
      </Shell>
    ),
  },
])
export default function App() {
  return <RouterProvider router={router} />
}
