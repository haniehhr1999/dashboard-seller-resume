"use client";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";

import {
  FiClock,
  FiDollarSign,
  FiInfo,
  FiPackage,
  FiSend,
  FiTruck,
  FiX,
} from "react-icons/fi";

export interface OfferFormData {
  quantity: string;
  unitPrice: string;
  shippingCost: string;
  deliveryDays: string;
  validityDays: string;
  paymentTerms: string;
  message: string;
}

interface SendOfferModalProps {
  isOpen: boolean;

  onClose: () => void;

  requestTitle: string;

  quantityUnit?: string;

  onSubmit?: (
    offer: OfferFormData,
  ) => void;
}

const initialForm: OfferFormData = {
  quantity: "",
  unitPrice: "",
  shippingCost: "",
  deliveryDays: "",
  validityDays: "3",
  paymentTerms: "",
  message: "",
};

const SendOfferModal = ({
  isOpen,
  onClose,
  requestTitle,
  quantityUnit = "کیلوگرم",
  onSubmit,
}: SendOfferModalProps) => {
  const [form, setForm] =
    useState<OfferFormData>(
      initialForm,
    );

  const [error, setError] =
    useState("");

  /* ================================
     Close With Escape
  ================================= */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    document.body.style.overflow =
      "hidden";

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );

      document.body.style.overflow =
        "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  /* ================================
     Update Form
  ================================= */

  const updateField = (
    key: keyof OfferFormData,
    value: string,
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

    if (error) {
      setError("");
    }
  };

  /* ================================
     Submit
  ================================= */

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!form.quantity) {
      setError(
        "مقدار قابل تأمین را وارد کنید.",
      );

      return;
    }

    if (!form.unitPrice) {
      setError(
        "قیمت پیشنهادی را وارد کنید.",
      );

      return;
    }

    if (!form.deliveryDays) {
      setError(
        "زمان تحویل را مشخص کنید.",
      );

      return;
    }

    if (onSubmit) {
      onSubmit(form);
    } else {
      console.log(
        "Offer submitted:",
        form,
      );
    }

    setForm(initialForm);

    onClose();
  };

  /* ================================
     Total
  ================================= */

  const quantity =
    Number(form.quantity) || 0;

  const unitPrice =
    Number(form.unitPrice) || 0;

  const shippingCost =
    Number(form.shippingCost) || 0;

  const totalPrice =
    quantity * unitPrice +
    shippingCost;

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]

        flex
        items-center
        justify-center

        bg-slate-950/50

        p-4

        backdrop-blur-sm
      "
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div
        className="
          max-h-[90vh]
          w-full
          max-w-[680px]

          overflow-y-auto

          rounded-3xl

          bg-white

          shadow-2xl
          shadow-slate-950/30
        "
      >
        {/* ==========================
            HEADER
        =========================== */}

        <div
          className="
            sticky
            top-0
            z-10

            flex
            items-start
            justify-between
            gap-4

            border-b
            border-slate-100

            bg-white

            px-6
            py-5
          "
        >
          <div>
            <span
              className="
                inline-flex

                rounded-lg

                bg-indigo-50

                px-2.5
                py-1

                text-xs
                font-medium
                text-indigo-600
              "
            >
              ارسال پیشنهاد فروش
            </span>

            <h2
              className="
                mt-2

                text-lg
                font-bold
                text-slate-900
              "
            >
              {requestTitle}
            </h2>

            <p
              className="
                mt-1

                text-xs
                text-slate-400
              "
            >
              شرایط پیشنهادی خود را برای
              خریدار ثبت کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center

              rounded-xl

              bg-slate-100

              text-slate-500

              transition

              hover:bg-red-50
              hover:text-red-500
            "
          >
            <FiX size={20} />
          </button>
        </div>

        {/* ==========================
            FORM
        =========================== */}

        <form
          onSubmit={handleSubmit}
          className="p-6"
        >
          <div
            className="
              grid
              gap-5

              sm:grid-cols-2
            "
          >
            {/* Quantity */}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                مقدار قابل تأمین
              </span>

              <div
                className="
                  flex
                  h-12
                  items-center

                  rounded-xl

                  border
                  border-slate-200

                  px-3

                  transition

                  focus-within:border-indigo-500
                  focus-within:ring-4
                  focus-within:ring-indigo-500/10
                "
              >
                <FiPackage className="ml-2 text-slate-400" />

                <input
                  type="number"
                  min="0"
                  value={
                    form.quantity
                  }
                  onChange={(e) =>
                    updateField(
                      "quantity",
                      e.target.value,
                    )
                  }
                  placeholder="مثلاً 500"
                  className="
                    h-full
                    min-w-0
                    flex-1
                    bg-transparent
                    text-sm
                    outline-none
                  "
                />

                <span className="text-xs text-slate-400">
                  {quantityUnit}
                </span>
              </div>
            </label>

            {/* Price */}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                قیمت هر {quantityUnit}
              </span>

              <div
                className="
                  flex
                  h-12
                  items-center

                  rounded-xl

                  border
                  border-slate-200

                  px-3

                  transition

                  focus-within:border-indigo-500
                  focus-within:ring-4
                  focus-within:ring-indigo-500/10
                "
              >
                <FiDollarSign className="ml-2 text-slate-400" />

                <input
                  type="number"
                  min="0"
                  value={
                    form.unitPrice
                  }
                  onChange={(e) =>
                    updateField(
                      "unitPrice",
                      e.target.value,
                    )
                  }
                  placeholder="قیمت پیشنهادی"
                  className="
                    h-full
                    min-w-0
                    flex-1
                    bg-transparent
                    text-sm
                    outline-none
                  "
                />

                <span className="text-xs text-slate-400">
                  تومان
                </span>
              </div>
            </label>

            {/* Shipping */}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                هزینه حمل
              </span>

              <div
                className="
                  flex
                  h-12
                  items-center

                  rounded-xl

                  border
                  border-slate-200

                  px-3

                  focus-within:border-indigo-500
                  focus-within:ring-4
                  focus-within:ring-indigo-500/10
                "
              >
                <FiTruck className="ml-2 text-slate-400" />

                <input
                  type="number"
                  min="0"
                  value={
                    form.shippingCost
                  }
                  onChange={(e) =>
                    updateField(
                      "shippingCost",
                      e.target.value,
                    )
                  }
                  placeholder="0"
                  className="
                    h-full
                    min-w-0
                    flex-1
                    bg-transparent
                    text-sm
                    outline-none
                  "
                />

                <span className="text-xs text-slate-400">
                  تومان
                </span>
              </div>
            </label>

            {/* Delivery */}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                زمان تحویل
              </span>

              <div
                className="
                  flex
                  h-12
                  items-center

                  rounded-xl

                  border
                  border-slate-200

                  px-3

                  focus-within:border-indigo-500
                  focus-within:ring-4
                  focus-within:ring-indigo-500/10
                "
              >
                <FiClock className="ml-2 text-slate-400" />

                <input
                  type="number"
                  min="1"
                  value={
                    form.deliveryDays
                  }
                  onChange={(e) =>
                    updateField(
                      "deliveryDays",
                      e.target.value,
                    )
                  }
                  placeholder="مثلاً 3"
                  className="
                    h-full
                    min-w-0
                    flex-1
                    bg-transparent
                    text-sm
                    outline-none
                  "
                />

                <span className="text-xs text-slate-400">
                  روز
                </span>
              </div>
            </label>

            {/* Validity */}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                اعتبار پیشنهاد
              </span>

              <select
                value={
                  form.validityDays
                }
                onChange={(e) =>
                  updateField(
                    "validityDays",
                    e.target.value,
                  )
                }
                className="
                  h-12
                  w-full

                  rounded-xl

                  border
                  border-slate-200

                  bg-white

                  px-3

                  text-sm
                  text-slate-700

                  outline-none

                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                "
              >
                <option value="1">
                  ۱ روز
                </option>

                <option value="3">
                  ۳ روز
                </option>

                <option value="5">
                  ۵ روز
                </option>

                <option value="7">
                  ۷ روز
                </option>

                <option value="14">
                  ۱۴ روز
                </option>
              </select>
            </label>

            {/* Payment */}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                شرایط پرداخت
              </span>

              <select
                value={
                  form.paymentTerms
                }
                onChange={(e) =>
                  updateField(
                    "paymentTerms",
                    e.target.value,
                  )
                }
                className="
                  h-12
                  w-full

                  rounded-xl

                  border
                  border-slate-200

                  bg-white

                  px-3

                  text-sm
                  text-slate-700

                  outline-none

                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                "
              >
                <option value="">
                  انتخاب کنید
                </option>

                <option value="cash">
                  نقدی
                </option>

                <option value="advance">
                  پیش‌پرداخت
                </option>

                <option value="credit">
                  اعتباری
                </option>

                <option value="negotiable">
                  توافقی
                </option>
              </select>
            </label>
          </div>

          {/* Message */}

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              توضیحات پیشنهاد
            </span>

            <textarea
              rows={4}
              value={form.message}
              onChange={(e) =>
                updateField(
                  "message",
                  e.target.value,
                )
              }
              placeholder="اگر توضیحی درباره کیفیت کالا، نحوه ارسال، بسته‌بندی یا شرایط معامله دارید بنویسید..."
              className="
                w-full

                resize-none

                rounded-xl

                border
                border-slate-200

                p-4

                text-sm
                leading-7

                outline-none

                placeholder:text-slate-400

                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-500/10
              "
            />
          </label>

          {/* Total */}

          <div
            className="
              mt-5

              rounded-2xl

              border
              border-indigo-100

              bg-indigo-50/60

              p-4
            "
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">
                  مبلغ تقریبی کل پیشنهاد
                </p>

                <p
                  className="
                    mt-1
                    text-xl
                    font-bold
                    text-indigo-700
                  "
                >
                  {new Intl.NumberFormat(
                    "fa-IR",
                  ).format(
                    totalPrice,
                  )}{" "}
                  تومان
                </p>
              </div>

              <FiDollarSign
                size={26}
                className="text-indigo-300"
              />
            </div>
          </div>

          {/* Info */}

          <div
            className="
              mt-4

              flex
              items-start
              gap-2

              rounded-xl

              bg-amber-50

              p-3

              text-xs
              leading-6
              text-amber-700
            "
          >
            <FiInfo
              size={17}
              className="mt-1 shrink-0"
            />

            اطلاعات پیشنهاد برای خریدار ارسال
            می‌شود و پس از پذیرش می‌توانید وارد
            مرحله مذاکره و معامله شوید.
          </div>

          {/* Error */}

          {error && (
            <p
              className="
                mt-4

                rounded-xl

                bg-red-50

                px-4
                py-3

                text-xs
                text-red-600
              "
            >
              {error}
            </p>
          )}

          {/* Buttons */}

          <div
            className="
              mt-6

              grid
              gap-3

              sm:grid-cols-[1fr_auto]
            "
          >
            <button
              type="submit"
              className="
                flex
                h-12
                items-center
                justify-center
                gap-2

                rounded-xl

                bg-indigo-600

                px-6

                text-sm
                font-medium
                text-white

                transition

                hover:bg-indigo-700
              "
            >
              <FiSend size={17} />

              ارسال پیشنهاد
            </button>

            <button
              type="button"
              onClick={onClose}
              className="
                h-12

                rounded-xl

                border
                border-slate-200

                px-6

                text-sm
                font-medium
                text-slate-600

                transition

                hover:bg-slate-50
              "
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SendOfferModal;