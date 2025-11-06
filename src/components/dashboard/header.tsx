"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CandlestickChart, CreditCard, LifeBuoy, LogOut, Settings, User } from "lucide-react"
import { useAuth } from "@/context/auth-context"
import Link from "next/link"

export default function Header() {
  const { user, logout } = useAuth();
  const demoBalance = 12751.66;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <CandlestickChart className="h-7 w-7 text-primary" />
        <h1 className="text-2xl font-headline font-bold tracking-tight">
          CandleMaster Pro
        </h1>
      </div>

      <div className="ml-auto flex items-center gap-4">
        {user ? (
          <>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">LIVE ACCOUNT</p>
              <p className="font-semibold">${demoBalance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            </div>
            <Button variant="outline">Deposit</Button>
            <Button variant="secondary">Withdrawal</Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="overflow-hidden rounded-full"
                >
                  <Avatar>
                    <AvatarImage src={user.photoURL || `https://picsum.photos/seed/${user.uid}/32/32`} alt={user.displayName || "User"} />
                    <AvatarFallback>{user.displayName?.[0] || user.email?.[0] || 'U'}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem><User className="mr-2 h-4 w-4" />Profile</DropdownMenuItem>
                <DropdownMenuItem><CreditCard className="mr-2 h-4 w-4" />Billing</DropdownMenuItem>
                <DropdownMenuItem><Settings className="mr-2 h-4 w-4" />Settings</DropdownMenuItem>
                <DropdownMenuItem><LifeBuoy className="mr-2 h-4 w-4" />Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}><LogOut className="mr-2 h-4 w-4" />Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <Button asChild variant="default" className="bg-green-600 hover:bg-green-700">
            <Link href="/login">Sign Up</Link>
          </Button>
        )}
      </div>
    </header>
  )
}
