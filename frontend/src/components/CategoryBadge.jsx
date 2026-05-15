const CategoryBadge = ({ category }) => {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
      {category}
    </span>
  )
}

export default CategoryBadge
