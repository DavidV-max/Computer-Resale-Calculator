"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Package, Upload } from "lucide-react"

export default function BulkValuation() {
  const [deviceList, setDeviceList] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleBulkValuation = async () => {
    setIsProcessing(true)
    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5 text-blue-600" />
          Bulk Device Valuation
        </CardTitle>
        <CardDescription>Upload or paste a list of devices for batch valuation</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Device List (one per line)</label>
              <Textarea
                placeholder="Example:&#10;Dell Latitude 7420, i7-1185G7, 16GB RAM, 512GB SSD&#10;HP EliteBook 840 G8, i5-1135G7, 8GB RAM, 256GB SSD&#10;Lenovo ThinkPad X1 Carbon Gen 9, i7-1165G7, 16GB RAM, 1TB SSD"
                value={deviceList}
                onChange={(e) => setDeviceList(e.target.value)}
                className="min-h-[200px]"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Upload CSV
              </Button>
              <Button
                onClick={handleBulkValuation}
                disabled={!deviceList.trim() || isProcessing}
                className="flex items-center gap-2"
              >
                {isProcessing ? "Processing..." : "Calculate Values"}
              </Button>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium mb-2">Bulk Valuation Benefits</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Process up to 100 devices at once</li>
              <li>• Export results to CSV/PDF</li>
              <li>• Automatic device recognition</li>
              <li>• Bulk pricing discounts available</li>
            </ul>

            {isProcessing && (
              <div className="mt-4 p-3 bg-blue-50 rounded border-l-4 border-blue-400">
                <p className="text-sm text-blue-700">Processing your device list... This may take a few moments.</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
