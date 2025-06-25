"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

export default function MarketTrends() {
  const trendData = [
    {
      category: "Gaming Laptops",
      trend: "up",
      change: "+12%",
      description: "High demand for RTX 4000 series laptops",
    },
    {
      category: "Business Desktops",
      trend: "stable",
      change: "0%",
      description: "Steady market for enterprise equipment",
    },
    {
      category: "Servers",
      trend: "up",
      change: "+8%",
      description: "Cloud migration driving server upgrades",
    },
    {
      category: "Network Equipment",
      trend: "down",
      change: "-5%",
      description: "Market saturation in SMB segment",
    },
  ]

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          Market Trends
        </CardTitle>
        <CardDescription>Current resale market trends for IT equipment</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trendData.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                {item.trend === "up" && <TrendingUp className="h-4 w-4 text-green-600" />}
                {item.trend === "down" && <TrendingDown className="h-4 w-4 text-red-600" />}
                {item.trend === "stable" && <Minus className="h-4 w-4 text-gray-600" />}
                <div>
                  <p className="font-medium">{item.category}</p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
              <span
                className={`font-bold ${
                  item.trend === "up" ? "text-green-600" : item.trend === "down" ? "text-red-600" : "text-gray-600"
                }`}
              >
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
