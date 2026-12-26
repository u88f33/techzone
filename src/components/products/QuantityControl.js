import { Minus, Plus } from 'lucide-react'
import React from 'react'

function QuantityControl({
    ...props
}) {
    
    const {
        increaseQuantity,
        decreaseQuantity,
        quantity,
        stock,
        QtyCtrlBtnContainer
    } = props;

  return (

            <div className={`${QtyCtrlBtnContainer}`}>


                <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="p-3 transition
                    hover:bg-neutral-100 disabled:opacity-40
                    dark:text-neutral-300 dark:hover:bg-neutral-800 max-lg:p-2"
                >
                <Minus size={16} />
                </button>

                <span className="min-w-10 text-center text-sm
                font-semibold max-lg:min-w-8 dark:text-white">
                    {quantity}
                </span>

                <button
                    type="button"
                    onClick={increaseQuantity}
                    disabled={quantity >= stock}
                    aria-label="Increase quantity"
                    className="p-3 transition
                    hover:bg-neutral-100 disabled:opacity-40
                    dark:text-neutral-300 dark:hover:bg-neutral-800 max-lg:p-2"
                >
                <Plus size={16} />
                </button>

            </div>
  )
}

export default QuantityControl