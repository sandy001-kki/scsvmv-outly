import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Home,
  BookOpen,
  Calendar,
  ClipboardList,
  FileText,
  DollarSign,
  GraduationCap,
  Library,
  User,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';

interface ProfileDetails {
  name: string;
  registerNo: string;
  course: string;
  academicYear: string;
  institution: string;
  dob: string;
  gender: string;
  fatherName: string;
  address: string;
  contact: string;
  email: string;
  parentContact: string;
}

interface ProfileCardProps {
  details: ProfileDetails;
}

const sidebarNavItems = [
    { title: 'Personal Details', href: '#', icon: User },
    { title: 'Attendance', href: '#', icon: Calendar },
    { title: 'Internal Marks', href: '#', icon: ClipboardList },
    { title: 'Course Details', href: '#', icon: BookOpen },
    { title: 'Exam Application/Hall Ticket', href: '#', icon: FileText },
    { title: 'Fee Details / Online Payment', href: '#', icon: DollarSign },
    { title: 'Graduate/Post Graduate Degree', href: '#', icon: GraduationCap },
    { title: 'Library', href: '#', icon: Library },
    { title: 'Home', href: '/', icon: Home },
    { title: 'Logout', href: '/resident/login', icon: LogOut },
];

export function ProfileCard({ details }: ProfileCardProps) {
  return (
    <div className="grid h-screen w-full lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-gray-100/40 lg:block dark:bg-gray-800/40">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-[60px] items-center border-b px-6">
            <Link className="flex items-center gap-2 font-semibold" href="#">
              <GraduationCap className="h-6 w-6" />
              <span>Student Portal</span>
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <nav className="grid items-start px-4 text-sm font-medium">
              {sidebarNavItems.map((item) => (
                <Link
                  key={item.title}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                  href={item.href}
                >
                  <item.icon className="h-4 w-4" />
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b bg-gray-100/40 px-6 dark:bg-gray-800/40">
           <Link className="flex items-center gap-2 font-semibold lg:hidden" href="#">
              <GraduationCap className="h-6 w-6" />
              <span className="">Student Portal</span>
            </Link>
        </header>
        <main className="flex-1 p-4 md:p-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Details</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-8 md:grid-cols-2">
                <div className="flex items-center gap-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage alt="Student Avatar" src="https://picsum.photos/seed/1/200/200" data-ai-hint="profile picture" />
                    <AvatarFallback>{details.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="grid gap-1">
                    <div className="font-semibold">{details.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {details.registerNo}
                    </div>
                  </div>
                </div>
                <div className="relative aspect-[4/3] w-full max-w-[200px] overflow-hidden rounded-lg">
                  <Image
                    alt="Founder"
                    className="object-cover"
                    src="https://www.kanchiuniv.ac.in/assets/images/founder.jpg"
                    fill
                    data-ai-hint="founder image"
                  />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="grid gap-4 pt-6">
                 <ProfileField label="Course" value={details.course} />
                <ProfileField label="Academic Year / Semester / Section" value={details.academicYear} />
                <ProfileField label="Institution" value={details.institution} />
                <ProfileField label="D.O.B. / Gender" value={`${details.dob} / ${details.gender}`} />
                <ProfileField label="Father Name" value={details.fatherName} />
                <ProfileField label="Residential Address" value={details.address} />
                <ProfileField label="Student Contact Number / Email" value={`${details.contact} / ${details.email}`} />
                <ProfileField label="Parent Contact Number" value={details.parentContact} />
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}


function ProfileField({ label, value }: { label: string; value: string }) {
    return (
        <div className="grid grid-cols-[150px_1fr] items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
            <span className="text-base font-semibold">{value}</span>
        </div>
    )
}