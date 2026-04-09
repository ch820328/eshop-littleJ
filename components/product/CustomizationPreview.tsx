"use client"

import React, { useEffect, useState } from 'react'
import { Stage, Layer, Text, Image as KonvaImage, Transformer } from 'react-konva'
import { useCustomizationStore } from '@/lib/store'
import useImage from 'use-image'

interface CustomizationPreviewProps {
  productImageUrl: string
  width?: number
  height?: number
}

const CustomizationPreview: React.FC<CustomizationPreviewProps> = ({ 
  productImageUrl, 
  width = 500, 
  height = 500 
}) => {
  const { text, font, fontSize, color, position, setPosition, scale, setScale } = useCustomizationStore()
  const [productImg] = useImage(productImageUrl)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return <div className="w-full h-full bg-muted animate-pulse rounded-2xl" />

  return (
    <div className="relative border rounded-2xl overflow-hidden bg-white shadow-inner">
      <Stage width={width} height={height}>
        <Layer>
          {/* Background Product Image */}
          {productImg && (
            <KonvaImage
              image={productImg}
              width={width}
              height={height}
              listening={false}
            />
          )}

          {/* Engraved Text */}
          <Text
            text={text}
            x={position.x}
            y={position.y}
            fontSize={fontSize}
            fontFamily={font}
            fill={color}
            draggable
            onDragEnd={(e) => {
              setPosition({ x: e.target.x(), y: e.target.y() })
            }}
            scaleX={scale}
            scaleY={scale}
            onTransformEnd={(e) => {
              const node = e.target
              setScale(node.scaleX())
            }}
          />
        </Layer>
      </Stage>
      <div className="absolute bottom-2 right-2 text-[10px] text-muted-foreground bg-white/50 px-2 py-1 rounded">
        Drag to reposition text
      </div>
    </div>
  )
}

export default CustomizationPreview
