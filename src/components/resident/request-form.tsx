"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createOutpassRequest } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import React from "react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Submit Request"}
    </Button>
  );
}

export function RequestForm({ residentId }: { residentId: string }) {
  const initialState = { message: null, errors: {} };
  const [state, dispatch] = useActionState(createOutpassRequest, initialState);
  const [startDate, setStartDate] = React.useState<Date>();
  const [endDate, setEndDate] = React.useState<Date>();
  const formRef = React.useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    if (state.message && !state.errors) {
        toast({
            title: "Success",
            description: state.message,
            variant: "default",
        });
        formRef.current?.reset();
        setStartDate(undefined);
        setEndDate(undefined);
    } else if (state.message && state.errors) {
        toast({
            title: "Error",
            description: state.message,
            variant: "destructive",
        });
    }
  }, [state, toast]);


  return (
    <form ref={formRef} action={dispatch} className="space-y-4">
      <input type="hidden" name="residentId" value={residentId} />
      
      <div className="space-y-2">
        <Textarea
          id="reason"
          name="reason"
          placeholder="Please provide a detailed reason for your request..."
          required
          rows={4}
          aria-describedby="reason-error"
        />
        <div id="reason-error" aria-live="polite" aria-atomic="true">
          {state.errors?.reason &&
            state.errors.reason.map((error: string) => (
              <p className="mt-2 text-sm text-destructive" key={error}>
                {error}
              </p>
            ))}
        </div>
      </div>
      
       <div className="space-y-2">
        <Label htmlFor="attachment">Attach File (Optional)</Label>
        <Input id="attachment" name="attachment" type="file" />
         <div aria-live="polite" aria-atomic="true">
            {state.errors?.attachment &&
                state.errors.attachment.map((error: string) => (
                <p className="mt-2 text-sm text-destructive" key={error}>
                    {error}
                </p>
                ))}
         </div>
      </div>


      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <input type="hidden" name="startTime" value={startDate?.toISOString()} />
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !startDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate ? format(startDate, "PPP") : <span>Start date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={setStartDate}
                initialFocus
                disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
              />
            </PopoverContent>
          </Popover>
           <div aria-live="polite" aria-atomic="true">
            {state.errors?.startTime && <p className="text-sm text-destructive">{state.errors.startTime[0]}</p>}
           </div>
        </div>
        <div className="space-y-2">
           <input type="hidden" name="endTime" value={endDate?.toISOString()} />
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !endDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {endDate ? format(endDate, "PPP") : <span>End date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={setEndDate}
                disabled={(date) => startDate ? date <= startDate : date < new Date()}
              />
            </PopoverContent>
          </Popover>
           <div aria-live="polite" aria-atomic="true">
            {state.errors?.endTime && <p className="text-sm text-destructive">{state.errors.endTime[0]}</p>}
           </div>
        </div>
      </div>
      
      <SubmitButton />
    </form>
  );
}
