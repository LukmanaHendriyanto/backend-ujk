create database db_siswa;
use db_siswa;

create table data_siswa (
	id int auto_increment primary key,
    nama varchar(50) not null,
    alamat varchar(100),
    tgl_lahir date,
    jurusan varchar(20)
    );

-- Data dummy
INSERT INTO data_siswa (nama, alamat, tgl_lahir, jurusan) VALUES
('Rian Hidayat', 'Jl. Merdeka No. 12, Jakarta', '2008-04-12', 'IPA'),
('Siti Aminah', 'Jl. Mawar No. 5, Bandung', '2007-09-23', 'SENI'),
('Budi Santoso', 'Jl. Pemuda No. 45, Surabaya', '2008-01-15', 'IPA'),
('Dewi Lestari', 'Jl. Anggrek No. 8, Yogyakarta', '2007-11-30', 'BAHASA'),
('Eko Prasetyo', 'Jl. Gatot Subroto No. 100, Medan', '2008-06-05', 'IPS');
 
drop table data_siswa;