import * as React from "react"
import { ChevronDown } from "lucide-react"

// --- Contexts ---
const DialogContext = React.createContext<{ isOpen: boolean; setIsOpen: (open: boolean) => void }>({ isOpen: false, setIsOpen: () => { } })
const SelectContext = React.createContext<{ value: string; onValueChange: (value: string) => void; isOpen: boolean; setIsOpen: (open: boolean) => void }>({ value: "", onValueChange: () => { }, isOpen: false, setIsOpen: () => { } })
const AccordionContext = React.createContext<{ value: string; onValueChange: (value: string) => void }>({ value: "", onValueChange: () => { } })
const AccordionItemContext = React.createContext<{ value: string }>({ value: "" })

// --- Dialog ---
export function Dialog({ children, open, onOpenChange }: { children: React.ReactNode, open?: boolean, onOpenChange?: (open: boolean) => void }) {
    const [internalOpen, setInternalOpen] = React.useState(false)
    const isOpen = open !== undefined ? open : internalOpen
    const setIsOpen = onOpenChange || setInternalOpen
    return <DialogContext.Provider value={{ isOpen, setIsOpen }}>{children}</DialogContext.Provider>
}

export function DialogTrigger({ children, asChild }: { children: React.ReactNode, asChild?: boolean }) {
    const { setIsOpen } = React.useContext(DialogContext)
    return <div onClick={() => setIsOpen(true)} className="inline-block cursor-pointer">{children}</div>
}

export function DialogContent({ children, className }: { children: React.ReactNode, className?: string }) {
    const { isOpen, setIsOpen } = React.useContext(DialogContext)
    if (!isOpen) return null
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className={`bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative ${className}`}>
                <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-slate-500 hover:text-slate-800">Desktop X</button>
                {children}
            </div>
        </div>
    )
}

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={`flex flex-col space-y-1.5 text-center sm:text-left mb-4 ${className}`} {...props} />
}

export function DialogTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return <h2 className={`text-lg font-semibold leading-none tracking-tight ${className}`} {...props} />
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={`flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-4 ${className}`} {...props} />
}

// --- Select ---
export function Select({ value, onValueChange, children }: { value: string, onValueChange: (val: string) => void, children: React.ReactNode }) {
    const [isOpen, setIsOpen] = React.useState(false)
    return <SelectContext.Provider value={{ value, onValueChange, isOpen, setIsOpen }}>{children}</SelectContext.Provider>
}

export function SelectTrigger({ children, className }: { children: React.ReactNode, className?: string }) {
    const { isOpen, setIsOpen } = React.useContext(SelectContext)
    return (
        <button onClick={() => setIsOpen(!isOpen)} className={`flex h-9 w-full items-center justify-between rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-slate-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}>
            {children}
        </button>
    )
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
    const { value } = React.useContext(SelectContext)
    return <span>{value || placeholder}</span>
}

export function SelectContent({ children }: { children: React.ReactNode }) {
    const { isOpen, setIsOpen } = React.useContext(SelectContext)
    if (!isOpen) return null
    return (
        <div className="absolute z-50 min-w-[8rem] overflow-hidden rounded-md border border-slate-200 bg-white text-slate-950 shadow-md animate-in fade-in-80 mt-1">
            <div className="p-1">{children}</div>
        </div>
    )
}

export function SelectItem({ value, children }: { value: string, children: React.ReactNode }) {
    const { onValueChange, setIsOpen } = React.useContext(SelectContext)
    return (
        <div
            onClick={() => { onValueChange(value); setIsOpen(false); }}
            className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none hover:bg-slate-100 focus:bg-slate-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
        >
            {children}
        </div>
    )
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={`rounded-xl border border-slate-200 bg-white text-slate-950 shadow ${className}`} {...props} />
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={`flex flex-col space-y-1.5 p-6 ${className}`} {...props} />
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return <h3 className={`font-semibold leading-none tracking-tight ${className}`} {...props} />
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={`p-6 pt-0 ${className}`} {...props} />
}

export function Badge({ className, variant = "default", ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "secondary" | "destructive" | "outline" }) {
    const variants = {
        default: "border-transparent bg-blue-600 text-white hover:bg-blue-700",
        secondary: "border-transparent bg-slate-100 text-slate-900 hover:bg-slate-200",
        destructive: "border-transparent bg-red-500 text-white hover:bg-red-600",
        outline: "text-slate-950 border-slate-200"
    }
    return <div className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 ${variants[variant]} ${className}`} {...props} />
}

// Button Component
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
    size?: "default" | "sm" | "lg" | "icon"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", ...props }, ref) => {
        const variants = {
            default: "bg-blue-600 text-white hover:bg-blue-700",
            destructive: "bg-red-500 text-white hover:bg-red-600",
            outline: "border border-slate-200 bg-white hover:bg-slate-100 hover:text-slate-900",
            secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
            ghost: "hover:bg-slate-100 hover:text-slate-900",
            link: "text-blue-600 underline-offset-4 hover:underline"
        }
        const sizes = {
            default: "h-9 px-4 py-2",
            sm: "h-8 rounded-md px-3 text-xs",
            lg: "h-10 rounded-md px-8",
            icon: "h-9 w-9"
        }
        return (
            <button
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
    ({ className, type, ...props }, ref) => {
        return (
            <input
                type={type}
                className={`flex h-9 w-full rounded-md border border-slate-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
                ref={ref}
                {...props}
            />
        )
    }
)
Input.displayName = "Input"

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
    ({ className, ...props }, ref) => {
        return (
            <textarea
                className={`flex min-h-[60px] w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
                ref={ref}
                {...props}
            />
        )
    }
)
Textarea.displayName = "Textarea"

// --- Accordion ---
export function Accordion({ type, collapsible, className, children }: { type?: "single" | "multiple", collapsible?: boolean, className?: string, children: React.ReactNode }) {
    const [value, setValue] = React.useState("")
    return <AccordionContext.Provider value={{ value, onValueChange: setValue }}>
        <div className={className}>{children}</div>
    </AccordionContext.Provider>
}

export function AccordionItem({ value, children, className }: { value: string, children: React.ReactNode, className?: string }) {
    return <AccordionItemContext.Provider value={{ value }}>
        <div className={`border-b ${className}`}>{children}</div>
    </AccordionItemContext.Provider>
}

export function AccordionTrigger({ children, className }: { children: React.ReactNode, className?: string }) {
    const { value: selectedValue, onValueChange } = React.useContext(AccordionContext)
    const { value: itemValue } = React.useContext(AccordionItemContext)
    const isOpen = selectedValue === itemValue

    return (
        <button
            onClick={() => onValueChange(isOpen ? "" : itemValue)}
            className={`flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline w-full text-left ${className}`}
        >
            {children}
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
    )
}

export function AccordionContent({ children, className }: { children: React.ReactNode, className?: string }) {
    const { value: selectedValue } = React.useContext(AccordionContext)
    const { value: itemValue } = React.useContext(AccordionItemContext)
    const isOpen = selectedValue === itemValue

    if (!isOpen) return null

    return (
        <div className={`overflow-hidden text-sm transition-all animate-in slide-in-from-top-2 ${className}`}>
            <div className="pb-4 pt-0 text-gray-600">{children}</div>
        </div>
    )
}
