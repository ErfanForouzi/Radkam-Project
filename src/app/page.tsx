"use client";

import { toast } from "react-toastify";
import { enToFa } from "./tools/persian";
import { useState, useEffect } from "react";
import { Button } from "./_components/button";
import { Textbox } from "./_components/textbox";
import { isGreaterThan, isOdd } from "./tools/utils";
import { Table, TableBody, TableCell, TableRow, TableTH } from "./_components/table";

type TableData = string[][];
type ErrorData = {
    [key: string]: string | undefined
}

export default function Home() {
    const [rows, setRows] = useState<number>(5);
    const [cols, setCols] = useState<number>(5);
    const [tableData, setTableData] = useState<TableData>(
        Array(rows)
            .fill(null)
            .map(() => Array(cols).fill(""))
    );
    const [errors, setErrors] = useState<ErrorData>({});
    const [isSorted, setIsSorted] = useState<boolean>(false);



    useEffect(() => {
        const allFilled = tableData.every((row) =>
            row.every((cell) => cell.trim() !== "")
        );
        if (allFilled && !isSorted) {
            const timer = setTimeout(() => {
                autoSortRows();
                setIsSorted(true);
                toast.success('جدول با موفقیت مرتب شد', { style: { fontFamily: "var(--font-vazir)" } })
            }, 200);

            return () => clearTimeout(timer)
        }
    }, [tableData, isSorted]);

    const handleInputBlur = (value: string) => {
        if (value.trim() === '') {
            toast.error("دوست عزیز لطفا وارد کن", { style: { fontFamily: "var(--font-vazir)" } })
        }
    }
    const handleInputChange = (row: number, col: number, value: string) => {
        const e: ErrorData = {}
        if (!/^[0-9]*$/.test(value)) {
            e.inputError = ''
        }
        setErrors(e);

        if (Object.keys(e).length) {
            toast.error("دوست عزیز لطفا عدد وارد نمایید", { style: { fontFamily: "var(--font-vazir)" } })
            return
        }
        setIsSorted(false);
        setTableData((prev) => {
            const newTableData = prev.map((rowItem) => [...rowItem]);
            newTableData[row][col] = value;
            return newTableData;
        });
    };

    function autoSortRows() {
        setTableData((prev) =>
            prev.map((rowItem, index) => {
                const nums = rowItem.map((col) => Number(col));
                const sorted =
                    index % 2 === 0
                        ? nums.sort((a, b) => a - b)
                        : nums.sort((a, b) => b - a);
                return sorted.map(String);
            })
        );
    };

    const handleGenerateTable = () => {
        const e: ErrorData = {};
        if (!isGreaterThan(rows, 3)) {
            e.rows = enToFa('عدد وارد شده باید حتما فرد و بزرگتر از 3  باشد');
        }
        if (!isGreaterThan(cols, 3)) {
            e.cols = enToFa('عدد وارد شده باید حتما فرد و بزرگتر از 3  باشد');
        }
        if (!isOdd(rows)) {
            e.rows = enToFa('عدد وارد شده باید حتما فرد و بزرگتر از 3  باشد');
        }
        if (!isOdd(cols)) {
            e.cols = enToFa('عدد وارد شده باید حتما فرد و بزرگتر از 3  باشد');
        }
        setErrors(e);

        if (Object.keys(e).length) {
            console.log(errors);
            return
        }
        setIsSorted(false);
        const newTable = Array(rows)
            .fill(null)
            .map(() => Array(cols).fill(""));
        setTableData(newTable);
    };

    return (
        <div className="p-6 flex flex-col gap-6 items-start">
            <h1 className="text-2xl  mb-4">
                پروژه رادکام
            </h1>
            <div className="flex flex-col sm:flex-row  gap-1 items-start  w-full ">
                <div className="w-full sm:w-1/2 flex flex-col items-start gap-2">
                    <label htmlFor="rows">
                        ردیف ها:
                    </label>
                    <Textbox
                        variant="primary"
                        min={3}
                        value={rows}
                        onChange={(e) => setRows(Number(e.target.value))}
                        type="number"
                        name="rows"
                    />
                    {errors.rows && (
                        <p className="text-red-500  flex">{errors.rows}</p>
                    )}
                </div>
                <div className="w-full sm:w-1/2 flex flex-col items-start gap-2">
                    <label htmlFor="cols">
                        ستون‌ها:
                    </label>
                    <Textbox
                        variant="primary"
                        min={3}
                        value={cols}
                        onChange={(e) => setCols(Number(e.target.value))}
                        type="number"
                        name="cols"
                    />
                    {errors.cols && (
                        <p className="text-red-500">{errors.cols}</p>
                    )}
                </div>
            </div>
            <Button variant="primary"
                onClick={handleGenerateTable}
            >
                ساخت جدول
            </Button>
            <Table variant="primary">
                <TableBody>
                    {tableData.map((row, r) => (
                        <TableRow key={r}>
                            <TableTH  className="border p-2 text-center">ردیف {enToFa(`${r+1}`)}</TableTH>
                            {row.map((cell, c) => (
                                <TableCell
                                    key={c}
                                    className="border p-2 text-center"
                                >
                                    <Textbox
                                        type="text"
                                        value={cell}
                                        onChange={(e) =>
                                            handleInputChange(r, c, e.target.value)
                                        }
                                        onBlur={(e) => handleInputBlur(e.target.value)}
                                        className="w-16 text-center border-0 outline-none bg-transparent"
                                    />
                                    {errors.inputError && (
                                        <label className="text-red-500 m-1 flex">{errors.inputError}</label>
                                    )}
                                </TableCell>
                            ))}
                        </TableRow>

                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
