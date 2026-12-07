"use client";

import { useState } from "react";
import {
    Button,
    Chip,
    FieldError,
    Form,
    Input,
    Label,
    ListBox,
    Select,
    TextArea,
    TextField,
} from "@heroui/react";
import { ArrowRight, PaperPlane } from "@gravity-ui/icons";
import AnimatedNumber from "./animated-number";
import {
    exchangeRates,
    projectTypes,
    type CurrencyCode,
} from "./pricing";

interface ServiceRequestFormProps {
    projectTypeId: string;
    onProjectTypeChange: (id: string) => void;
    estimateRwf: number;
    currency: CurrencyCode;
    selectedAddOnIds: string[];
}

export default function ServiceRequestForm({
    projectTypeId,
    onProjectTypeChange,
    estimateRwf,
    currency,
    selectedAddOnIds,
}: ServiceRequestFormProps) {
    const [submitted, setSubmitted] = useState(false);

    const { symbol, rate } = exchangeRates[currency];
    const convertedTotal = estimateRwf * rate;
    const fractionDigits = currency === "RWF" ? 0 : 2;
    const estimateLabel =
        symbol === "$"
            ? `$${convertedTotal.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
              })}`
            : `${Math.round(convertedTotal).toLocaleString("en-US")} RWF`;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const data = Object.fromEntries(
            new FormData(event.currentTarget).entries()
        );

        // TODO: send `data` to a backend or email service once one is
        // configured. `resend` is installed but this project has no API route
        // or API key set up yet.
        console.log("Service request:", data);
        setSubmitted(true);
    };

    return (
        <section
            id="request"
            aria-labelledby="request-heading"
            className="overflow-hidden rounded-[2.5rem] bg-zinc-200 ring-0 ring-zinc-300 dark:bg-zinc-950 dark:ring-zinc-800 p-5 md:p-8"
        >
            <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] ">
                {/* Left division: statement + live estimate */}
                <div className="flex flex-col justify-between gap-10 bg-zinc-100 p-6 md:p-9 dark:bg-zinc-800 rounded-[2.5rem]">
                    <div>
                        <Chip
                            color="warning"
                            variant="soft"
                            className="bg-amber-600/35 w-fit flex gap-1.5 items-center"
                        >
                            Request
                        </Chip>
                        <h2
                            id="request-heading"
                            className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100"
                        >
                            Tell me what you&apos;re building.
                        </h2>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                            Share the goal, the pages or features you need, and
                            your timeline. I&apos;ll reply with a scope and a
                            fixed quote.
                        </p>
                    </div>

                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                            Attached estimate
                        </p>
                        <p className="mt-2 flex items-baseline gap-2 text-4xl font-extrabold leading-none tracking-tight tabular-nums text-zinc-900 md:text-5xl dark:text-zinc-100">
                            {symbol === "$" && "$"}
                            <AnimatedNumber
                                key={currency}
                                value={convertedTotal}
                                maximumFractionDigits={fractionDigits}
                            />
                            {symbol !== "$" && (
                                <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                                    RWF
                                </span>
                            )}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                            Estimate only — the final quote depends on scope.
                        </p>
                    </div>
                </div>

                {/* Right division: the form fields */}
                <div className="p-6 md:p-9 [--field-background:var(--color-zinc-50)] [--input-bg:var(--color-zinc-50)] dark:[--field-background:var(--color-zinc-800)] dark:[--input-bg:var(--color-zinc-800)]">
                    <Form
                        className="flex flex-col gap-4"
                        validationBehavior="aria"
                        onSubmit={handleSubmit}
                    >
                        <Select
                            isRequired
                            className="w-full"
                            name="project_type"
                            value={projectTypeId}
                            onChange={(value) => {
                                if (value != null) {
                                    onProjectTypeChange(String(value));
                                }
                            }}
                        >
                            <Label>Project type</Label>
                            <Select.Trigger>
                                <Select.Value />
                                <Select.Indicator />
                            </Select.Trigger>
                            <Select.Popover>
                                <ListBox>
                                    {projectTypes.map((type) => (
                                        <ListBox.Item
                                            key={type.id}
                                            id={type.id}
                                            textValue={type.name}
                                        >
                                            {type.name}
                                            <ListBox.ItemIndicator />
                                        </ListBox.Item>
                                    ))}
                                </ListBox>
                            </Select.Popover>
                            <FieldError />
                        </Select>

                        <div className="grid grid-cols-1 gap-5">
                            <TextField isRequired className="w-full" name="name">
                                <Label>Name</Label>
                                <Input placeholder="Your name" />
                                <FieldError />
                            </TextField>

                            <TextField
                                isRequired
                                className="w-full"
                                name="contact"
                            >
                                <Label>Email or phone</Label>
                                <Input placeholder="you@example.com or +250 ..." />
                                <FieldError />
                            </TextField>
                        </div>

                        <TextField
                            isRequired
                            className="w-full"
                            name="description"
                        >
                            <Label>Project description</Label>
                            <TextArea
                                rows={5}
                                placeholder="What are you building, what should it do, and when do you need it?"
                            />
                            <FieldError />
                        </TextField>

                        <input
                            type="hidden"
                            name="estimate_rwf"
                            value={estimateRwf}
                        />
                        <input
                            type="hidden"
                            name="estimate_display"
                            value={estimateLabel}
                        />
                        <input
                            type="hidden"
                            name="currency"
                            value={currency}
                        />
                        <input
                            type="hidden"
                            name="add_ons"
                            value={selectedAddOnIds.join(",")}
                        />

                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                className="w-full justify-center gap-2 rounded-full bg-amber-600 font-semibold text-black hover:bg-amber-500 sm:w-auto"
                            >
                                Send request
                                <ArrowRight />
                                </Button>
                        </div>

                        {submitted && (
                            <p
                                role="status"
                                className="rounded-2xl bg-amber-600/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-400"
                            >
                                Request captured locally. Email delivery
                                isn&apos;t connected yet, so nothing was sent.
                            </p>
                        )}
                    </Form>
                </div>
            </div>
        </section>
    );
}
