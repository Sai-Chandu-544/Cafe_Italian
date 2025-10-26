import monthlyHighlights from "../images/monthlyHighlights.png"

export const MonthlyHighlights = () => {
  return (
     <div className="min-h-screen flex items-center justify-center bg-[#050505] w-full">
      <img
        src={monthlyHighlights}
        alt="Example"
        className="w-full max-w-full rounded-lg shadow-lg object-cover"
      />
    </div>
  )
}

