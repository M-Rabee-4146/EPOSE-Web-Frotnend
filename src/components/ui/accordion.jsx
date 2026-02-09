import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "./utils"

const AccordionContext = React.createContext({
  activeValue: null,
  setActiveValue: () => { },
  collapsible: true
})

export function Accordion({ children, className, type = "single", collapsible = true }) {
  const [activeValue, setActiveValue] = React.useState(null)

  return (
    <AccordionContext.Provider value={{ activeValue, setActiveValue, collapsible }}>
      <div className={cn("space-y-4", className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

export function AccordionItem({ children, value, className }) {
  return (
    <div className={cn("border rounded-xl", className)} data-state={value === React.useContext(AccordionContext).activeValue ? "open" : "closed"}>
      {React.Children.map(children, child =>
        React.isValidElement(child) ? React.cloneElement(child, { itemValue: value }) : child
      )}
    </div>
  )
}

export function AccordionTrigger({ children, className, itemValue }) {
  const { activeValue, setActiveValue, collapsible } = React.useContext(AccordionContext)
  const isOpen = activeValue === itemValue

  const handleClick = (e) => {
    e.preventDefault()
    if (isOpen && collapsible) {
      setActiveValue(null)
    } else {
      setActiveValue(itemValue)
    }
  }

  return (
    <button
      type="button"
      className={cn(
        "flex w-full items-center justify-between py-6 font-semibold text-[#0F5156] transition-all",
        className
      )}
      onClick={handleClick}
    >
      {children}
      <ChevronDown
        className={cn(
          "h-5 w-5 shrink-0 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
      />
    </button>
  )
}

export function AccordionContent({ children, className, itemValue }) {
  const { activeValue } = React.useContext(AccordionContext)
  const isOpen = activeValue === itemValue

  if (!isOpen) return null

  return (
    <div className={cn("pb-6 pt-0 text-gray-600", className)}>
      {children}
    </div>
  )
}
