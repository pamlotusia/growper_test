import * as React from "react"

import { cn } from "@/lib/utils"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  )
}

function CardHeaderMenu ({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header-menu"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end flex flex-row flex-nowrap items-center gap-2",
        className
      )}
      {...props}
    />
  )
}

function CardHeaderButton({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      data-slot="card-header-button"
      className={cn(
        "px-3 h-8 w-auto whitespace-nowrap flex items-center justify-center gap-1 rounded-md border",
        className
      )}
      {...props}
    />
  )
}

function CardKPIHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-kpi-header"
      className={cn(
         "flex items-center justify-between gap-2 px-6",
        className
      )}
      {...props}
    />
  );
}


export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  CardHeaderMenu,
  CardHeaderButton,
  CardKPIHeader
}
