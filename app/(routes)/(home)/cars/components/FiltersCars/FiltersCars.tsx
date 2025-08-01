import *  as React from "react";

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { FiltersCarsProps } from "./FiltersCars.types";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export function FiltersCars(props: FiltersCarsProps) {
    const {clearFilters, setFilters, filters} = props;

    const handleFilter = (filter: string, value: string) => {
        setFilters(filter, value);
    }
  return (
    <div className="flex flex-col gap-5 space-y-4 md:flex-row md:space-y-0 md:gap-5 mt-5 mb-8 gap-x-4">
        <Select onValueChange={(Value) => handleFilter("type", Value)}
            value={filters.type}>
            <SelectTrigger className=" w-[180px]">
                <SelectValue placeholder="Car type"/>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Car type</SelectLabel>
                    <SelectItem value="sedan">Sedan</SelectItem>
                    <SelectItem value="suv">Suv</SelectItem>
                    <SelectItem value="coupe">Coupé</SelectItem>
                    <SelectItem value="familiar">Familiar</SelectItem>
                    <SelectItem value="deluxe">Deluxe</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>

        <Select onValueChange={(Value) => handleFilter("transmission", Value)}
            value={filters.transmission}>
            <SelectTrigger className=" w-[180px]">
                <SelectValue placeholder="Transmission type"/>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Transmission</SelectLabel>
                    <SelectItem value="automatic">Automatic</SelectItem>
                    <SelectItem value="manual">Manual</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>

        <Select onValueChange={(Value) => handleFilter("engine", Value)}
            value={filters.engine}>
            <SelectTrigger className=" w-[180px]">
                <SelectValue placeholder="Motor type"/>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Motor type</SelectLabel>
                    <SelectItem value="gasoil">Gasoil</SelectItem>
                    <SelectItem value="diesel">Diesel</SelectItem>
                    <SelectItem value="electic">Electric</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>

        <Select onValueChange={(Value) => handleFilter("people", Value)}
            value={filters.people}>
            <SelectTrigger className=" w-[180px]">
                <SelectValue placeholder="People"/>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>People</SelectLabel>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="4">4</SelectItem>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="7">7</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>

        <Button onClick={clearFilters}>
            Remove filters 
            <Trash2 className="w-4 h-4 ml-2"/>

        </Button>

    </div>
  )
}
